"""Build FlyScope's educational display subset. See docs/ANATOMY.md for rights and inputs."""
import argparse
import ast
import csv
import gzip
import heapq
import io
import json
import math
import struct
import time
from collections import Counter, defaultdict
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.request import urlopen

import fast_simplification
import numpy as np

BUCKET = "https://storage.googleapis.com/flywire-data/codex"
MESH = "https://storage.googleapis.com/flywire_neuropil_meshes/neuropils/neuropil_mesh_v141_v6/mesh"
LABELS = "https://raw.githubusercontent.com/murthylab/codex/3477b6cfccaf3bf976e6af0d40513ad221311a36/codex/data/brain_regions.py"
# Two public example cells per class; IDs are strings to preserve 64-bit identifiers in JS.
SEEDS = {
    "optic": ["720575940603318240", "720575940599457990"],
    "mushroom": ["720575940602815200", "720575940602564320"],
    "central": ["720575940602747360", "720575940603747360"],
    "antennal": ["720575940610505170", "720575940607687260"],
    "lateral": ["720575940610762850", "720575940604663520"],
}
GROUPS = {
    "optic": {"LA", "ME", "AME", "LO", "LOP"}, "mushroom": {"MB"},
    "antennal": {"AL"}, "central": {"EB", "FB", "PB", "NO"}, "lateral": {"LH"},
}
CELL_GROUPS = {
    "optic_lobe_intrinsic": "optic", "Kenyon_Cell": "mushroom", "MBON": "mushroom",
    "CX": "central", "ALPN": "antennal", "ALLN": "antennal", "LHLN": "lateral",
}


def fetch(url):
    for attempt in range(3):
        try:
            with urlopen(url, timeout=40) as response:
                return response.read()
        except OSError:
            if attempt == 2:
                raise
            time.sleep(attempt + 1)


def mesh_labels():
    # Read only the dataset's static identifier mapping, without running upstream Python.
    for statement in ast.parse(fetch(LABELS)).body:
        if isinstance(statement, ast.Assign) and isinstance(statement.targets[0], ast.Name):
            if statement.targets[0].id == "REGIONS":
                return [(name, i) for name, (i, _) in ast.literal_eval(statement.value).items() if i >= 0]
    raise ValueError("Missing upstream region IDs")


def load_surface(label):
    name, region_id = label
    parts = json.loads(fetch(f"{MESH}/{region_id}:0"))["fragments"]
    vertices, triangles, offset = [], [], 0
    for part in parts:
        raw = fetch(f"{MESH}/{part}")
        count = struct.unpack_from("<I", raw)[0]
        vertices.append(np.frombuffer(raw, "<f4", 3 * count, 4).reshape(-1, 3))
        triangles.append(np.frombuffer(raw, "<u4", offset=4 + count * 12).reshape(-1, 3) + offset)
        offset += count
    points = np.concatenate(vertices).astype("float64")
    faces = np.concatenate(triangles).astype("int32")
    return name, points, faces


def get_contacts(root):
    url = f"{BUCKET}/synapses/fafb/783/with_partners/{root}_out.csv.gz"
    return root, list(csv.reader(io.StringIO(gzip.decompress(fetch(url)).decode())))


def simplify_cell(root):
    raw = fetch(f"{BUCKET}/skeletons/fafb/lod1/{root}.swc").decode()
    coords, parents, children = {}, {}, defaultdict(list)
    for line in raw.splitlines():
        if not line or line.startswith("#"):
            continue
        node, _, x, y, z, _, parent = line.split()
        node, parent = int(node), int(parent)
        coords[node] = np.array([float(x), float(y), float(z)])
        parents[node] = parent
        if parent >= 0:
            children[parent].append(node)
    # Rank terminal extensions by cable length. Keep connected paths through
    # the arbor instead of dropping arbitrary edges from large neurons.
    subtree = {}
    longest = {}
    roots = [n for n, parent in parents.items() if parent < 0]
    stack = roots.copy()
    preorder = []
    while stack:
        node = stack.pop()
        preorder.append(node)
        stack.extend(children[node])
    for node in reversed(preorder):
        candidates = [(subtree[c] + math.dist(coords[c], coords[node]), c) for c in children[node]]
        subtree[node], longest[node] = max(candidates, default=(0, None))
    queue = [(-subtree[root], root, -1) for root in roots]
    heapq.heapify(queue)
    retained = defaultdict(list)
    tips = 0
    while queue and tips < 112:
        negative_length, node, parent = heapq.heappop(queue)
        if -negative_length < 1200:
            break
        if parent >= 0:
            retained[parent].append(node)
        while longest[node] is not None:
            best = longest[node]
            for child in children[node]:
                if child != best:
                    score = subtree[child] + math.dist(coords[node], coords[child])
                    heapq.heappush(queue, (-score, child, node))
            retained[node].append(best)
            node = best
        tips += 1
    children = retained
    lines = []
    for start in coords:
        if parents[start] >= 0 and len(children[start]) == 1:
            continue
        for child in children[start]:
            path = [start, child]
            while len(children[path[-1]]) == 1:
                path.append(children[path[-1]][0])
            points = np.array([coords[n] for n in path])
            # Omit submicron terminal twigs and approximate each remaining branch
            # within one micrometre of its traced polyline.
            if not children[path[-1]] and np.linalg.norm(np.diff(points, axis=0), axis=1).sum() < 1200:
                continue
            pending = [(0, len(points)-1)]
            while pending:
                i, j = pending.pop()
                a, b = points[i], points[j]
                if j > i + 1:
                    delta = b - a
                    section = points[i+1:j] - a
                    t = np.clip(section @ delta / max(float(delta @ delta), 1e-6), 0, 1)
                    distances = np.linalg.norm(section - t[:, None] * delta, axis=1)
                    if distances.max() > 1000:
                        k = i + 1 + int(distances.argmax())
                        pending.extend([(i, k), (k, j)])
                        continue
                lines.extend([a, b])
    return root, np.array(lines)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, default=Path(__file__).resolve().parents[1] / "public/data/anatomy.json")
    output = parser.parse_args().output
    labels = mesh_labels()
    with ThreadPoolExecutor(max_workers=8) as pool:
        surfaces = list(pool.map(load_surface, labels))
        seeds = [r for group in SEEDS.values() for r in group]
        contacts = dict(pool.map(get_contacts, seeds))
        classes = {row["root_id"]:row["class"] for row in csv.DictReader(io.StringIO(gzip.decompress(
            fetch(f"{BUCKET}/data/fafb/783/classification.csv.gz")).decode()))}
        roots = set(seeds)
        for root, records in contacts.items():
            counts = Counter(row[0] for row in records if row[0] in classes and row[0] != root)
            if counts:
                roots.add(counts.most_common(1)[0][0])
        cells = dict(pool.map(simplify_cell, sorted(roots)))

    all_points = np.concatenate([p for _, p, _ in surfaces])
    lo, hi = all_points.min(axis=0), all_points.max(axis=0)
    center = (hi + lo) / 2
    scale = 2 / (hi[0] - lo[0])

    def normalize(points):
        # Negative XYZ produces an upright frontal presentation. Reverse winding below.
        return np.round((center - points) * scale, decimals=5).ravel().tolist()

    meshes = []
    for name, vertices, faces in sorted(surfaces, key=lambda surface:surface[0]):
        target = min(len(faces), 1350 if name.split("_")[0] in GROUPS["optic"] else 650, max(48, math.ceil(len(faces) * .14)))
        if target < len(faces):
            # Quadric error tolerances depend on units. Simplify at atlas scale.
            normalized = (vertices - center) * scale
            normalized, faces = fast_simplification.simplify(normalized, faces, target_count=target)
            vertices = normalized / scale + center
        region = next((key for key, codes in GROUPS.items() if name.split("_")[0] in codes), "other")
        meshes.append(dict(name=name, region=region, positions=normalize(vertices),
                           indices=faces[:, ::-1].ravel().tolist()))
    neurons = [dict(id=root, region=CELL_GROUPS.get(classes[root], "other"),
                    cellClass=classes[root], segments=normalize(points)) for root, points in cells.items()]
    synapses = []
    for pre, rows in contacts.items():
        by_target = defaultdict(list)
        for post, x, y, z in rows:
            if post in roots and pre != post:
                by_target[post].append(np.array([int(x)*4, int(y)*4, int(z)*40]))
        for post, positions in by_target.items():
            idx = np.linspace(0, len(positions)-1, min(16, len(positions)), dtype=int)
            for i in idx:
                synapses.append(dict(pre=pre, post=post, position=normalize(positions[i])))
    data = dict(version=1, source="FlyWire FAFB v783", meshes=meshes, neurons=neurons, synapses=synapses)
    output.write_text(json.dumps(data, separators=(",", ":")) + "\n")
    print(f"{len(meshes)} surfaces, {len(neurons)} cells, {len(synapses)} synapse samples; {output.stat().st_size:,} bytes")


if __name__ == "__main__":
    main()
