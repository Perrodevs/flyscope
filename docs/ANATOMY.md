# Anatomy and connectivity data

FlyScope displays selected structures and cells in one common coordinate system, FlyWire FAFB14.1. The dataset comes from an adult female *Drosophila melanogaster*. The geometry is a teaching aid for navigating a published reconstruction. A region's assigned color, contour texture, and the moving lights in Neural Activity are display choices.

## Sources and reuse

- The **regional surfaces** come directly from the [FlyWire neuropil mesh release v141 v6](https://storage.googleapis.com/flywire_neuropil_meshes/neuropils/neuropil_mesh_v141_v6/info). FlyWire registered standard neuropil domains from JFRC2 into FAFB space. Arnim Jenett, Kazunori Shinomiya and Kei Ito produced the underlying BrainName domains. The original domains carry [CC BY 4.0](https://github.com/VirtualFlyBrain/DrosAdultBRAINdomains/blob/master/LICENSE-NOTES.md). See [Ito et al., 2014](https://doi.org/10.1016/j.neuron.2013.12.017) and the registration methods of [Dorkenwald et al., 2024](https://doi.org/10.1038/s41586-024-07558-y). The [Codex region identifiers](https://github.com/murthylab/codex/blob/3477b6cfccaf3bf976e6af0d40513ad221311a36/codex/data/brain_regions.py) identify each mesh.
- The **neuron skeletons**, cell classifications and partner-indexed chemical synapse sites come from the FlyWire Consortium's [Codex](https://codex.flywire.ai/) FAFB v783 public release. The source for the geometry is electron microscopy of one adult female brain, followed by reconstruction, proofreading, and skeletonization. Credit the FlyWire Consortium, Dorkenwald et al., and [Schlegel et al., 2024](https://doi.org/10.1038/s41586-024-07686-5). See also [Zheng et al., 2018](https://doi.org/10.1016/j.cell.2018.06.019) for the original EM volume and [Matsliah et al., 2024](https://doi.org/10.1038/s41586-024-07981-1) for optic-lobe cell typing.
- The bundled **anatomy.json** derives from FlyWire public release data licensed under [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). Reuse of the bundled data requires attribution, an indication of changes, and noncommercial use. The application's MIT license covers its original code. These terms and their scope are stated in the [FlyWire data guidelines](https://flywire.ai/guidelines).

## What the display contains

The beta file contains **78 neuropil surfaces**, **19 reconstructed neurons**, and **176 sampled chemical contacts across 12 directed cell pairs**. The 3D layer has 14,132 triangles and 13,436 neurite line segments. The JSON occupies 1,011,702 bytes, or 269,095 bytes when compressed with gzip level 6. Actual transfer size depends on the host.

- **Surfaces.** FlyScope groups lamina, medulla, accessory medulla, lobula and lobula plate as optic lobes. The mushroom bodies comprise calyces, peduncles, and medial and vertical lobes. The noduli, ellipsoid body, fan-shaped body and protocerebral bridge form the central complex. Antennal lobes and lateral horns are separate groups. All remaining registered neuropils provide context. The surfaces are atlas-derived boundaries registered to this specimen.
- **Neurons.** The selection begins with one left and one right example in each of five FlyWire classes (optic-lobe intrinsic, Kenyon cell, central complex, antennal-lobe projection neuron and lateral-horn local neuron), then includes each seed's most frequent outgoing partner with a public classification record. A class identifies a cell's association. A single cell's branches may reach several neuropils.
- **Connections.** Coordinates indicate recorded output contact sites from the ten seeds to other members of the displayed set. The subset retains up to sixteen positions per directed cell pair. Counts in this display are counts of displayed samples. Selection by output partner frequency makes this sample unsuitable for estimating typical connection strengths or cell frequencies.
- **Coordinates.** The source mesh and SWC positions are in nanometres. Synaptic locations in the per-cell partner files are in FlyWire voxels (4 × 4 × 40 nm). We convert them to nanometres, apply the same translation and scale to all three layers, and orient the display with dorsal up. Two display units span the width of the atlas. The camera starts on the anterior side.
- **Changes.** Meshes use quadric simplification with a 14% target, a floor of 48 triangles, and a cap of 1,350 triangles per optic-lobe surface or 650 otherwise. Each skeleton retains up to 112 terminal paths ranked by additional cable length. The display omits short terminal twigs (under 1.2 µm) and approximates surviving branch paths with a deviation tolerance of 1 µm. Display coordinates are rounded. Synapse markers may appear slightly offset from a simplified neurite's centerline.

## Rebuilding the subset

The browser reads a local static file. Data regeneration is optional and uses individual cell records, one class table and small surface fragments. It does not fetch the multi-gigabyte skeleton archive.

From the repository root, use a Python 3.11 virtual environment with the dependency versions below.

```sh
python3.11 -m venv /tmp/flyscope-build-env
/tmp/flyscope-build-env/bin/pip install numpy==2.4.6 fast-simplification==0.2.0
/tmp/flyscope-build-env/bin/python scripts/prepare_anatomy.py
```

The generator records each source root ID as a string so JavaScript preserves all digits. Source URLs follow these public object layouts.

```text
https://storage.googleapis.com/flywire-data/codex/skeletons/fafb/lod1/{root_id}.swc
https://storage.googleapis.com/flywire-data/codex/synapses/fafb/783/with_partners/{root_id}_out.csv.gz
https://storage.googleapis.com/flywire-data/codex/data/fafb/783/classification.csv.gz
https://storage.googleapis.com/flywire_neuropil_meshes/neuropils/neuropil_mesh_v141_v6/mesh/{segment_id}:0
```
