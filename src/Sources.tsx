import { BookOpen, ExternalLink } from "lucide-react";
const refs = [
  [
    "FlyWire · FAFB v783",
    "https://codex.flywire.ai/",
    "Explore the underlying connectome and its annotations.",
    "Explora el conectoma y sus anotaciones.",
  ],
  [
    "Dorkenwald et al. · Nature (2024)",
    "https://doi.org/10.1038/s41586-024-07558-y",
    "Wiring diagram of an adult female brain. Source of the neuron and synapse counts.",
    "Diagrama de conexiones del cerebro de una hembra adulta. Fuente de los recuentos de neuronas y sinapsis.",
  ],
  [
    "Schlegel et al. · Nature (2024)",
    "https://doi.org/10.1038/s41586-024-07686-5",
    "Whole-brain annotations and cell types.",
    "Anotaciones y tipos celulares de todo el cerebro.",
  ],
  [
    "FlyBrain · snedea",
    "https://github.com/snedea/flybrain",
    "Technical and visual reference for navigating a connectome in the browser.",
    "Referencia técnica y visual para recorrer un conectoma en el navegador.",
  ],
  [
    "FlyBrain · live",
    "https://flybrain.app/",
    "Try the independent FlyBrain simulation.",
    "Prueba la simulación independiente FlyBrain.",
  ],
  [
    "FlyBrainLab",
    "https://github.com/FlyBrainLab/FlyBrainLab",
    "Research environment for developing and testing circuit models.",
    "Entorno de investigación para desarrollar y probar modelos de circuitos.",
  ],
  [
    "Virtual Fly Brain",
    "https://www.virtualflybrain.org/",
    "A searchable atlas connecting anatomy, neurons, and microscopy.",
    "Atlas que conecta anatomía, neuronas y microscopía.",
  ],
  [
    "FlyWire · data guidelines",
    "https://join.flywire.ai/guidelines",
    "Terms for reuse of public FlyWire data.",
    "Condiciones de reutilización de los datos públicos de FlyWire.",
  ],
];
export function SourcePage({ lang }: { lang: number }) {
  const t = (en: string, es: string) => (lang ? es : en);
  return (
    <>
      <div className="page-intro">
        <div className="eyebrow">
          <span className="line" />
          {t("PROJECT NOTES", "NOTAS DEL PROYECTO")}
        </div>
        <h1>{t("About & Sources", "Acerca de y fuentes")}</h1>
        <p>
          {t(
            "FlyScope is an independent educational atlas by poshoDEV, built for Day 03 of 30 projects.",
            "FlyScope es un atlas educativo independiente de poshoDEV, creado para el día 03 del reto de 30 proyectos.",
          )}
        </p>
      </div>
      <div className="reading">
        <section>
          <h2>{t("What is a connectome?", "¿Qué es un conectoma?")}</h2>
          <p>
            {t(
              "A connectome maps which neurons connect to one another. In this fly, researchers traced branches across electron microscope images and identified chemical synapses, the sites where one neuron can send a signal to another.",
              "Un conectoma indica qué neuronas se conectan entre sí. En esta mosca, los investigadores siguieron ramificaciones en imágenes de microscopía electrónica e identificaron sinapsis químicas, los sitios donde una neurona puede transmitir una señal a otra.",
            )}
          </p>
          <h2>{t("Why a fruit fly?", "¿Por qué una mosca de la fruta?")}</h2>
          <p>
            {t(
              "Drosophila melanogaster can learn odors, follow moving objects, and navigate. Its small brain lets researchers trace circuits across an entire animal’s brain and connect those circuits to experimentally studied behaviors.",
              "Drosophila melanogaster puede aprender olores, seguir objetos en movimiento y orientarse. Su cerebro pequeño permite trazar circuitos a escala cerebral y relacionarlos con comportamientos estudiados experimentalmente.",
            )}
          </p>
        </section>
        <section>
          <h2>{t("Reading the data", "Cómo interpretar los datos")}</h2>
          <p>
            {t(
              "The overview counts describe the published 2024 female reconstruction. The viewer uses simplified anatomical surfaces and a small sample of traced neurons and contacts. Surface contours and colors make boundaries easier to see. The Neural Activity pulses are educational graphics.",
              "Las cifras de la portada corresponden a la reconstrucción de una hembra publicada en 2024. El visor usa superficies anatómicas simplificadas y una pequeña muestra de neuronas trazadas y contactos. Los contornos y colores facilitan reconocer los límites. Los pulsos de Actividad neuronal son gráficos educativos.",
            )}
          </p>
          <h2>{t("Credits & licenses", "Créditos y licencias")}</h2>
          <p>
            {t(
              "Original FlyScope code is MIT. FlyWire public data carry CC BY-NC 4.0, which limits reuse to noncommercial purposes. Gallery plates retain their individual Creative Commons licenses. Each image links to its author, source, and license.",
              "El código original de FlyScope usa MIT. Los datos públicos de FlyWire usan CC BY-NC 4.0, que limita su reutilización a fines no comerciales. Cada lámina de la galería conserva su licencia Creative Commons y enlaza a su autoría, fuente y licencia.",
            )}
          </p>
          <div className="doc-links">
            {["ANATOMY", "GALLERY", "SCIENCE", "THIRD_PARTY_NOTICES"].map(
              (s, i) => (
                <a
                  key={s}
                  href={import.meta.env.BASE_URL + "credits/" + s + ".md"}
                  target="_blank"
                  rel="noreferrer"
                >
                  {
                    [
                      t("Anatomy credits", "Créditos de anatomía"),
                      t("Image credits", "Créditos de imágenes"),
                      t("Research notes", "Notas de investigación"),
                      t("Third-party notices", "Avisos de terceros"),
                    ][i]
                  }{" "}
                  <ExternalLink size={12} />
                </a>
              ),
            )}
          </div>
        </section>
      </div>
      <div className="section-heading">
        <h2>{t("Research & tools", "Investigaciones y herramientas")}</h2>
        <BookOpen size={20} />
      </div>
      <div className="source-list">
        {refs.map(([name, url, en, es]) => (
          <a key={url} href={url} target="_blank" rel="noreferrer">
            <div>
              <h3>{name}</h3>
              <p>{t(en, es)}</p>
            </div>
            <ExternalLink size={16} />
          </a>
        ))}
      </div>
    </>
  );
}
