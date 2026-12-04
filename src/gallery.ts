type Bilingual = readonly [english: string, spanish: string];

export interface GalleryImage {
  id: string;
  image: string;
  title: Bilingual;
  description: Bilingual;
  author: string;
  source: string;
  license: string;
  licenseUrl: string;
}

const schlegel =
  "Philipp Schlegel (University of Cambridge / MRC LMB) · FlyWire.ai";
const by4 = {
  license: "CC BY 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
};
const by2 = {
  license: "CC BY 2.0",
  licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
};

export const gallery: GalleryImage[] = [
  {
    id: "large-neurons",
    image: "gallery/large-neurons.webp",
    title: ["Fifty branching neurons", "Cincuenta neuronas ramificadas"],
    description: [
      "The 50 largest neurons in the FlyWire reconstruction branch far across the brain. Color lets you follow their shapes.",
      "Las 50 neuronas más grandes de la reconstrucción de FlyWire se ramifican por todo el cerebro. El color ayuda a seguir su forma.",
    ],
    author: schlegel,
    source: "https://flyconnecto.me/media/flywire_top50_prism_3/",
    ...by4,
  },
  {
    id: "synapses",
    image: "gallery/synapses.webp",
    title: ["A synapse up close", "Una sinapsis de cerca"],
    description: [
      "At left, red arrows mark sites where a cell releases chemical signals. At right, dots mark detected synapses in a slice of the hemibrain dataset. Figure 4, Scheffer et al. (2020).",
      "A la izquierda, las flechas rojas señalan dónde una célula libera señales químicas. A la derecha, los puntos marcan sinapsis detectadas en un corte del conjunto hemibrain. Figura 4, Scheffer y colaboradores (2020).",
    ],
    author: "Louis K. Scheffer, C. Shan Xu, Michal Januszewski et al. · eLife",
    source: "https://elifesciences.org/articles/57443/figures#fig4",
    ...by4,
  },
  {
    id: "fruit-fly",
    image: "gallery/fruit-fly.webp",
    title: ["Meet Drosophila melanogaster", "Conoce a Drosophila melanogaster"],
    description: [
      "A photograph of the fruit fly shows its red compound eye beneath a translucent wing. Each compound eye has many small lenses.",
      "En esta foto de la mosca de la fruta se distinguen el ojo compuesto rojo y el ala translúcida. Cada ojo compuesto tiene muchas lentes pequeñas.",
    ],
    author: "michael · Flickr / Wikimedia Commons",
    source:
      "https://commons.wikimedia.org/wiki/File:Drosophila_melanogaster_-_Fruit_fly.png",
    ...by2,
  },
  {
    id: "mushroom-bodies",
    image: "gallery/mushroom-bodies.webp",
    title: [
      "Mushroom bodies in fluorescence",
      "Mushroom bodies en fluorescencia",
    ],
    description: [
      "Three fluorescent labeling patterns appear separately on the left. Aligning the confocal scans lets the researchers overlay them and compare the labeled cells on the right.",
      "A la izquierda aparecen por separado tres patrones de marcado fluorescente. Al alinear las imágenes de microscopía confocal, el equipo pudo superponerlas y comparar las células marcadas a la derecha.",
    ],
    author:
      "Arnim Jenett, Johannes E. Schindelin & Martin Heisenberg · BMC Bioinformatics",
    source:
      "https://commons.wikimedia.org/wiki/File:Drosophila_melanogaster_brain_expression_patterns.jpg",
    ...by2,
  },
  {
    id: "visual-neurons",
    image: "gallery/visual-neurons.webp",
    title: ["Visual projection neurons", "Neuronas de proyección visual"],
    description: [
      "Roughly 8,000 reconstructed neurons connect the visual system to the central brain. Their branches form broad fans on either side.",
      "Unas 8,000 neuronas reconstruidas conectan el sistema visual con el cerebro central. Sus ramificaciones forman abanicos a ambos lados.",
    ],
    author: schlegel,
    source: "https://flyconnecto.me/visual_projection/",
    ...by4,
  },
  {
    id: "whole-brain",
    image: "gallery/whole-brain.webp",
    title: [
      "The whole-brain reconstruction",
      "La reconstrucción del cerebro completo",
    ],
    description: [
      "Neurons traced from electron microscopy fill this reconstruction of an adult female fly brain. The colors distinguish structures in the rendering.",
      "Las neuronas trazadas a partir de microscopía electrónica llenan esta reconstrucción del cerebro de una hembra adulta. El color distingue estructuras en la imagen.",
    ],
    author: schlegel,
    source: "https://flyconnecto.me/media/all_neurons/",
    ...by4,
  },
];
