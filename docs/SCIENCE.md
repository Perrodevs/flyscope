# Scientific basis

FlyScope explores the adult fruit fly, *Drosophila melanogaster*. Researchers can identify individual neuron types in different flies, trace their branches in electron micrographs, and compare that wiring with experiments on how a fly sees, remembers an odor, or steers. A **connectome** records which neurons connect to which others in a specimen. A **chemical synapse** is a site where one neuron can signal to another using a neurotransmitter. Two neurons can share many synapses. [Dorkenwald et al., Nature (2024)](https://doi.org/10.1038/s41586-024-07558-y) · [Schlegel et al., Nature (2024)](https://doi.org/10.1038/s41586-024-07686-5)

## Reading the overview

| Published quantity | What was counted |
| --- | --- |
| 139,255 neurons | Neurons reconstructed in the whole brain of one adult female fly in the 2024 FlyWire study. |
| 54.5 million chemical synapses | Synapses between those reconstructed neurons. Counting neuron pairs gives a different number. |
| More than 8,400 cell types | Distinct cell types reported in the companion analysis of the same brain. |

These are study-wide counts. The specimen, proofreading snapshot and classification scheme matter when comparing counts across studies. The educational viewer displays a selection of structures. A colorful outline identifies a region whose interior contains many neural branches. Anatomical location alone cannot establish that two cells connect or that a stimulus made either cell fire. [Connectome paper](https://doi.org/10.1038/s41586-024-07558-y) · [Cell-typing paper](https://doi.org/10.1038/s41586-024-07686-5)

## Atlas references

| Structure | Basis for the educational description |
| --- | --- |
| Optic lobes | Matsliah et al. map cell types and their connections in the adult visual system. Takemura et al. trace circuits involved in detecting the motion of a bright edge. [Cell-type map](https://doi.org/10.1038/s41586-024-07981-1) · [Motion circuit](https://doi.org/10.7554/eLife.24394) |
| Mushroom bodies | Aso et al. describe how sensory input carried by Kenyon cells reaches compartments implicated in learned responses to odors. [Aso et al., eLife (2014)](https://pmc.ncbi.nlm.nih.gov/articles/PMC4273437/) |
| Central complex | Hulse et al. reconstruct circuits involved in the fly’s sense of heading and how heading information can guide navigation. [Hulse et al., eLife (2021)](https://pmc.ncbi.nlm.nih.gov/articles/PMC9477501/) |
| Antennal lobes | Gao, Yuan and Chess trace olfactory receptor neurons to specific glomeruli. The identity and combination of active glomeruli help encode an odor. [Gao et al., Nature Neuroscience (2000)](https://doi.org/10.1038/77680) |
| Lateral horns | Dolan et al. distinguish lateral horn cell populations and study their roles in odor-guided behavior and interactions with mushroom body output. [Dolan et al., eLife (2019)](https://pmc.ncbi.nlm.nih.gov/articles/PMC6529221/) |

## Research tools consulted

### FlyBrain

FlyBrain is a browser-based project in `snedea/flybrain`, descended from Seth Miller’s *worm-sim*. In a direct Chrome check of the hosted site, closing the introduction revealed the canvas, and the plus control increased its zoom from 1.0 to 1.3. The source also defines food, touch and light stimuli and a brain guide. The availability of individual toolbar controls depends on the interface mode. FlyScope takes visual cues from its dark field, region colors and direct manipulation. The inspected upstream implementation uses a Web Worker for leaky integrate-and-fire updates, WebGL points for the activity panel, and Three.js orbit controls in the 3D guide. The guide defines some regions with spheres, rings and cylinders. Its shapes should not be traced as anatomical boundaries. [Hosted interface](https://flybrain.app/) · [Pinned implementation](https://github.com/snedea/flybrain/tree/9191824d17871b7851645782d53d23f213ddb938/js)

The checked-in metadata reports 139,255 neurons and 2,698,236 edges in this simulation’s graph. The repository exposes a compressed binary of 12,443,952 bytes plus CSV tables. The worker bridge loads `connectome.bin.gz` and `neuron_meta.json`. The repository’s MIT notice covers software. The upstream FlyWire public release carries its own terms. FlyScope uses FlyBrain as a design and implementation reference. [Metadata](https://github.com/snedea/flybrain/blob/9191824d17871b7851645782d53d23f213ddb938/data/neuron_meta.json) · [Files](https://github.com/snedea/flybrain/tree/9191824d17871b7851645782d53d23f213ddb938/data) · [MIT notice](https://github.com/snedea/flybrain/blob/9191824d17871b7851645782d53d23f213ddb938/license.md) · [FlyWire terms](https://join.flywire.ai/guidelines)

### FlyWire

FlyWire and its collaborators reconstructed the brain-wide wiring diagram by segmenting an electron microscopy volume and proofreading the resulting cells. Codex provides a searchable interface to neurons, their annotations and their connections. The public FAFB v783 release is identified by FlyWire as CC BY-NC 4.0. Materials from separate studies, including individual article figures, carry the terms stated by their authors and publishers. [FlyWire](https://flywire.ai/) · [Codex](https://codex.flywire.ai/) · [Public-release terms and citation guide](https://join.flywire.ai/guidelines)

### FlyBrainLab

FlyBrainLab couples interactive 3D exploration with the construction and execution of circuit models. Its research environment uses a notebook frontend, NeuroArch databases and computing services. Its installation repository carries BSD-3-Clause. Its dataset catalog lists separate source terms, including CC BY 4.0 for Hemibrain. FlyScope links to the platform for readers interested in computational experiments. [Software and license](https://github.com/FlyBrainLab/FlyBrainLab) · [Dataset catalog](https://github.com/FlyBrainLab/datasets) · [Lazar et al., eLife (2021)](https://doi.org/10.7554/eLife.62362)

### Virtual Fly Brain

Virtual Fly Brain brings data from many laboratories into shared template coordinates and uses an anatomical ontology to associate different names with the same structure. Its 3D, slice and region browsers let researchers compare anatomical images, morphology and connectivity across sources. Individual records link back to the originating data and publications. [Virtual Fly Brain overview](https://www.virtualflybrain.org/docs/overview/) · [Virtual Fly Brain](https://www.virtualflybrain.org/)

## Interpreting activity

The **Educational Visualization** mode uses animated marks to suggest how a signal can travel. The speed slider sets the pace of the animation, and intensity changes the display. Neither slider represents an experimentally measured firing rate. Visual, olfactory and movement-related examples illustrate the functions discussed above. The animation does not compute stimulus-specific spike trains, synaptic delays or a fly’s behavior.
