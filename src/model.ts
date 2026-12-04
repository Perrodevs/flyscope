export type RegionId =
  "optic" | "mushroom" | "central" | "antennal" | "lateral" | "other";
export type MeshData = {
  name: string;
  region: RegionId;
  positions: number[];
  indices: number[];
};
export interface BrainData {
  meshes: MeshData[];
  neurons: { id: string; region: string; segments: number[] }[];
  synapses: { pre: string; post: string; position: number[] }[];
}
let pending: Promise<BrainData> | undefined;
export function anatomy(): Promise<BrainData> {
  return (pending ??= fetch(import.meta.env.BASE_URL + "data/anatomy.json")
    .then((r) => {
      if (!r.ok) throw Error("Anatomy unavailable");
      return r.json();
    })
    .catch((error) => {
      pending = undefined;
      throw error;
    }));
}
export const colors: Record<RegionId, string> = {
  optic: "#70c9e7",
  mushroom: "#efaf79",
  central: "#a996f1",
  antennal: "#66ceaa",
  lateral: "#e38caf",
  other: "#ada0c6",
};
export type SceneOptions = {
  selected: RegionId | null;
  hidden: RegionId[];
  palette: Record<RegionId, string>;
  opacity: number;
  activity: boolean;
  playing: boolean;
  speed: number;
  intensity: number;
  reduced: boolean;
  neurons: boolean;
  pair: string;
};
export type CameraAction =
  | "reset"
  | "in"
  | "out"
  | "left"
  | "right"
  | "up"
  | "down"
  | "panLeft"
  | "panRight"
  | "panUp"
  | "panDown";
