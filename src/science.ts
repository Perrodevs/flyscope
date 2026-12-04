export type RegionId =
  "optic" | "mushroom" | "central" | "antennal" | "lateral";
type Translation = [english: string, spanish: string];

export interface Region {
  id: RegionId;
  name: Translation;
  location: Translation;
  description: Translation;
  source: string;
  reference: string;
  color: string;
}

export const regions: Region[] = [
  {
    id: "optic",
    name: ["Optic lobes", "Lóbulos ópticos"],
    location: ["Behind each compound eye", "Detrás de cada ojo compuesto"],
    description: [
      "A moving edge activates neighboring points in the eye one after another. Circuits in the optic lobes compare those signals to detect which way the edge is moving.",
      "Cuando un borde se mueve, activa puntos vecinos del ojo uno tras otro. Los circuitos de los lóbulos ópticos comparan esas señales para detectar hacia dónde se mueve.",
    ],
    source: "https://doi.org/10.1038/s41586-024-07981-1",
    reference: "Matsliah et al. · Nature, 2024",
    color: "#70c9e7",
  },
  {
    id: "mushroom",
    name: ["Mushroom bodies", "Cuerpos pedunculados"],
    location: [
      "One in each half of the central brain",
      "Uno en cada mitad del cerebro central",
    ],
    description: [
      "A fly can learn that an odor predicts a reward. In the mushroom bodies, Kenyon cells carry sensory signals to sites where experience can change how strongly those signals influence behavior.",
      "Una mosca puede aprender que un olor anuncia una recompensa. En los cuerpos pedunculados, las células de Kenyon llevan señales sensoriales a sitios donde la experiencia modifica cuánto influyen en la conducta.",
    ],
    source: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4273437/",
    reference: "Aso et al. · eLife, 2014",
    color: "#efaf79",
  },
  {
    id: "central",
    name: ["Central complex", "Complejo central"],
    location: [
      "Along the midline of the brain",
      "En la línea media del cerebro",
    ],
    description: [
      "As a fly turns, activity in a compass-like circuit tracks its heading. The central complex combines cues from the surroundings with information about the fly’s own movement to help it navigate.",
      "Cuando la mosca gira, la actividad de un circuito que funciona como brújula sigue su orientación. El complejo central combina señales del entorno con información sobre los movimientos de la mosca para guiarla.",
    ],
    source: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9477501/",
    reference: "Hulse et al. · eLife, 2021",
    color: "#a996f1",
  },
  {
    id: "antennal",
    name: ["Antennal lobes", "Lóbulos antenales"],
    location: [
      "Near the front of the brain, behind the antennae",
      "Al frente del cerebro, detrás de las antenas",
    ],
    description: [
      "Smell receptors send signals into small compartments called glomeruli. Receptors of the same type typically converge on the same compartment, giving each odor a pattern of activity.",
      "Los receptores del olfato envían señales a pequeños compartimentos llamados glomérulos. Los receptores del mismo tipo suelen converger en el mismo compartimento, de modo que cada olor produce un patrón de actividad.",
    ],
    source: "https://doi.org/10.1038/77680",
    reference: "Gao, Yuan & Chess · Nature Neuroscience, 2000",
    color: "#66ceaa",
  },
  {
    id: "lateral",
    name: ["Lateral horns", "Cuernos laterales"],
    location: [
      "Near the outer edge of each central brain hemisphere",
      "Cerca del borde externo de cada mitad del cerebro central",
    ],
    description: [
      "Signals from the antennal lobes reach the lateral horns. Some neurons here help the fly approach or avoid odors, and some also receive information from the mushroom bodies about past experience.",
      "Las señales de los lóbulos antenales llegan a los cuernos laterales. Algunas neuronas de esta región ayudan a la mosca a acercarse a un olor o evitarlo, y otras también reciben de los cuerpos pedunculados información sobre experiencias previas.",
    ],
    source: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6529221/",
    reference: "Dolan et al. · eLife, 2019",
    color: "#e38caf",
  },
];
