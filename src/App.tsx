import { useEffect, useMemo, useRef, useState } from "react";
import {
  Activity,
  AudioWaveform,
  BookOpen,
  Box,
  Check,
  ChevronRight,
  CircleDot,
  ExternalLink,
  Eye,
  EyeOff,
  FlaskConical,
  Globe2,
  Image as ImageIcon,
  Layers3,
  LayoutDashboard,
  Menu,
  PanelRightClose,
  PanelRightOpen,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Scan,
  ScanLine,
  Settings2,
  Waypoints,
  X,
} from "lucide-react";
import { regions } from "./science";
import { gallery, type GalleryImage } from "./gallery";
import { colors, type RegionId, type SceneOptions } from "./model";
import Viewport from "./Viewport";
import { ConnectionPicker } from "./ConnectionPicker";
import { SourcePage } from "./Sources";
const entries = [
  { id: "overview", label: ["Overview", "Inicio"], icon: LayoutDashboard },
  { id: "explorer", label: ["Brain Explorer", "Explorador"], icon: Box },
  {
    id: "activity",
    label: ["Neural Activity", "Actividad neuronal"],
    icon: AudioWaveform,
  },
  { id: "atlas", label: ["Brain Atlas", "Atlas cerebral"], icon: Layers3 },
  { id: "gallery", label: ["Gallery", "Galería"], icon: ImageIcon },
  {
    id: "sources",
    label: ["About & Sources", "Acerca de y fuentes"],
    icon: BookOpen,
  },
] as const;

const readRoute = () => {
  const [id, region] = location.hash.slice(1).split("/");
  return {
    page: entries.find((v) => v.id === id)?.id ?? "overview",
    region: regions.find((v) => v.id === region)?.id ?? null,
  };
};
const rel = (p: string) => import.meta.env.BASE_URL + p;
function Chip({ color }: { color: string }) {
  return <i className="chip" style={{ backgroundColor: color }} />;
}
export default function App() {
  const [route, setRoute] = useState(readRoute),
    page = route.page;
  const [lang, setLang] = useState(() =>
    localStorage.getItem("flyscope.language") === "es" ? 1 : 0,
  );
  const t = (en: string, es: string) => (lang ? es : en);
  const [menu, setMenu] = useState(false),
    [panel, setPanel] = useState(true);
  const [selected, setSelected] = useState<RegionId | null>(route.region),
    [hidden, setHidden] = useState<RegionId[]>([]);
  const [palette, setPalette] = useState({ ...colors }),
    [opacity, setOpacity] = useState(0.92),
    [neurons, setNeurons] = useState(true);
  const [speed, setSpeed] = useState(1),
    [intensity, setIntensity] = useState(1),
    [playing, setPlaying] = useState(true),
    [epoch, restart] = useState(0);
  const [pair, setPair] = useState("");
  const [preset, setPreset] = useState("all");
  const [reduced, setReduced] = useState(() =>
    localStorage.getItem("flyscope.motion")
      ? localStorage.getItem("flyscope.motion") === "reduce"
      : matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [photo, setPhoto] = useState<GalleryImage | null>(null),
    dialog = useRef<HTMLDialogElement>(null);
  const [galleryFilter, setGalleryFilter] = useState("all");
  useEffect(() => {
    const changed = () => {
      const r = readRoute();
      setRoute(r);
      setSelected(r.region);
      setHidden([]);
      setPreset("all");
      setPair("");
      setMenu(false);
      setPhoto(null);
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", changed);
    return () => window.removeEventListener("hashchange", changed);
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang ? "es" : "en";
    localStorage.setItem("flyscope.language", lang ? "es" : "en");
    document.title =
      "FlyScope · " + entries.find((n) => n.id === page)!.label[lang];
  }, [lang, page]);
  useEffect(() => {
    document.documentElement.dataset.motion = reduced ? "reduce" : "full";
  }, [reduced]);
  useEffect(() => {
    if (photo) dialog.current?.showModal();
    else dialog.current?.close();
  }, [photo]);
  const toggleMotion = () => {
    setReduced(!reduced);
    localStorage.setItem("flyscope.motion", reduced ? "full" : "reduce");
  };
  const opts = useMemo<SceneOptions>(
    () => ({
      selected: page === "overview" ? null : selected,
      hidden: page === "overview" ? [] : hidden,
      palette: page === "overview" ? colors : palette,
      opacity: page === "overview" ? 1 : opacity,
      activity: page === "activity",
      playing,
      speed,
      intensity,
      reduced,
      neurons: page === "overview" || neurons,
      pair: page === "explorer" && neurons ? pair : "",
    }),
    [
      page,
      selected,
      hidden,
      palette,
      opacity,
      playing,
      speed,
      intensity,
      reduced,
      neurons,
      pair,
    ],
  );
  const select = (r: RegionId | null) => {
    setSelected(r);
    setHidden((h) => h.filter((id) => id !== r));
    setPreset("custom");
  };
  const current = regions.find((r) => r.id === selected);
  const locate = (id: RegionId) => {
    location.hash = "explorer/" + id;
  };
  const isInstrument = page === "explorer" || page === "activity";
  const sourcesNav = (
    <a className="quiet-button" href="#sources">
      <BookOpen size={16} />
      {t("View sources", "Ver fuentes")}
    </a>
  );
  const metrics = [
    [
      Waypoints,
      "139,255",
      t("Reconstructed neurons", "Neuronas reconstruidas"),
    ],
    [CircleDot, "54.5M", t("Chemical synapses", "Sinapsis químicas")],
    [Layers3, "8,400+", t("Annotated cell types", "Tipos celulares anotados")],
  ] as const;
  const groups = [
    ["all", t("All images", "Todas")],
    ["recon", t("Reconstructions", "Reconstrucciones")],
    ["micro", t("Microscopy", "Microscopía")],
    ["organism", t("Organism", "Organismo")],
  ];
  const imageGroup = (id: string) =>
    id === "fruit-fly"
      ? "organism"
      : ["mushroom-bodies", "synapses"].includes(id)
        ? "micro"
        : "recon";
  const title = entries.find((n) => n.id === page)!.label[lang];
  const regionTitle = (id: string) =>
    regions.find((r) => r.id === id)?.name[lang] ??
    t("Surrounding anatomy", "Anatomía circundante");
  return (
    <div className="app">
      <a
        className="skip"
        href="#content"
        onClick={(e) => {
          e.preventDefault();
          document.querySelector<HTMLElement>("#content")?.focus();
        }}
      >
        {t("Skip to content", "Saltar al contenido")}
      </a>
      <aside className={"sidebar " + (menu ? "opened" : "")}>
        <a href="#overview" className="brand" aria-label="FlyScope">
          <img src={rel("flyscope.svg")} alt="" />
          FlyScope
        </a>
        <div className="nav-wrapper">
          <div className="nav-group">
            <p className="nav-label">{t("WORKSPACE", "ESPACIO DE TRABAJO")}</p>
            <nav aria-label={t("Workspace", "Espacio de trabajo")}>
              {entries.slice(0, 3).map(({ id, icon: Icon, label }) => (
                <a
                  key={id}
                  className={page === id ? "on" : ""}
                  aria-current={page === id ? "page" : undefined}
                  href={"#" + id}
                  onClick={() => setMenu(false)}
                >
                  <Icon />
                  {label[lang]}
                </a>
              ))}
            </nav>
          </div>
          <div className="nav-group">
            <p className="nav-label">{t("LIBRARY", "BIBLIOTECA")}</p>
            <nav aria-label={t("Library", "Biblioteca")}>
              {entries.slice(3).map(({ id, icon: Icon, label }) => (
                <a
                  key={id}
                  className={page === id ? "on" : ""}
                  aria-current={page === id ? "page" : undefined}
                  href={"#" + id}
                  onClick={() => setMenu(false)}
                >
                  <Icon />
                  {label[lang]}
                </a>
              ))}
            </nav>
          </div>
        </div>
        <div className="sidebar-bottom">
          <span className="maker-mark">p.</span>
          <div>
            <strong>poshoDEV</strong>
            <small>{t("DAY", "DÍA")} 03 / 30</small>
          </div>
        </div>
      </aside>
      <div className="work">
        <header className="topbar">
          <button
            className="mobile-menu iconbtn"
            onClick={() => setMenu(!menu)}
            aria-label={t("Toggle navigation", "Alternar navegación")}
            aria-expanded={menu}
          >
            {menu ? <X /> : <Menu />}
          </button>
          <div className="breadcrumb">
            <span>FlyScope</span>
            <ChevronRight size={14} />
            <b>{title}</b>
          </div>
          <div className="top-actions">
            <button
              className={"motion " + (reduced ? "active" : "")}
              aria-pressed={reduced}
              onClick={toggleMotion}
              title={t("Reduce motion", "Reducir movimiento")}
              aria-label={t("Reduce motion", "Reducir movimiento")}
            >
              <Activity size={17} />
            </button>
            <span className="top-rule" />
            <Globe2 size={15} />
            <div className="language" aria-label={t("Language", "Idioma")}>
              {["EN", "ES"].map((l, i) => (
                <button
                  key={l}
                  onClick={() => setLang(i)}
                  aria-pressed={lang === i}
                  className={lang === i ? "active" : ""}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>
        </header>
        {menu && (
          <button
            className="scrim"
            aria-label={t("Close menu", "Cerrar menú")}
            onClick={() => setMenu(false)}
          />
        )}
        <main id="content" tabIndex={-1} className={"main page-" + page}>
          {page === "overview" && (
            <>
              <div className="page-intro">
                <div className="eyebrow">
                  <span className="line" />{" "}
                  {t("INTERACTIVE NEUROANATOMY", "NEUROANATOMÍA INTERACTIVA")}
                </div>
                <h1>{t("Atlas overview", "Panorama del atlas")}</h1>
              </div>
              <div className="hero">
                <div className="hero-copy">
                  <span className="species">
                    <i />
                    Drosophila melanogaster
                  </span>
                  <h2>
                    {t("Explore the mind", "Explora la mente")}
                    <br />
                    <em>{t("of a fly.", "de una mosca.")}</em>
                  </h2>
                  <p>
                    {t(
                      "Look inside the fruit fly brain. Rotate a 3D reconstruction and discover the regions behind vision, memory, and movement.",
                      "Mira dentro del cerebro de la mosca de la fruta. Gira una reconstrucción 3D y descubre las regiones que participan en la visión, la memoria y el movimiento.",
                    )}
                  </p>
                  <a className="primary" href="#explorer">
                    <Box />
                    {t("Explore the Brain", "Explorar el cerebro")}
                  </a>
                </div>
                <Viewport compact opts={opts} pick={locate} lang={lang} />
              </div>
              <div className="section-heading stat-head">
                <h2>
                  {t("The connectome in numbers", "El conectoma en cifras")}
                </h2>
                <a
                  className="inline-link"
                  href="https://doi.org/10.1038/s41586-024-07558-y"
                  target="_blank"
                  rel="noreferrer"
                >
                  FlyWire · Nature 2024 <ExternalLink size={13} />
                </a>
              </div>
              <div className="metrics">
                {metrics.map(([Icon, val, label]) => (
                  <div key={val}>
                    <span className="metric-icon">
                      <Icon />
                    </span>
                    <div>
                      <strong>{val}</strong>
                      <small>{label}</small>
                    </div>
                  </div>
                ))}
              </div>
              <div className="section-heading">
                <h2>{t("Explore the atlas", "Recorre el atlas")}</h2>
                <span className="micro">
                  {t("FIELD GUIDE", "GUÍA DE CAMPO")}
                </span>
              </div>
              <div className="feature-grid">
                {[
                  [
                    "atlas",
                    "regions/optic.webp",
                    t("Brain Atlas", "Atlas cerebral"),
                    t(
                      "Locate five brain regions and learn what each one does.",
                      "Localiza cinco regiones del cerebro y conoce sus funciones.",
                    ),
                    Layers3,
                  ],
                  [
                    "activity",
                    "gallery/large-neurons.webp",
                    t("Neural Activity", "Actividad neuronal"),
                    t(
                      "Experiment with illustrative signals across the brain.",
                      "Experimenta con señales ilustrativas en el cerebro.",
                    ),
                    AudioWaveform,
                  ],
                  [
                    "gallery",
                    "gallery/fruit-fly.webp",
                    t("Specimen gallery", "Galería de especímenes"),
                    t(
                      "See the organism, microscopy, and traced neurons.",
                      "Observa el organismo, la microscopía y las neuronas trazadas.",
                    ),
                    ImageIcon,
                  ],
                ].map((row) => {
                  const [id, img, name, desc] = row as string[];
                  const Icon = row[4] as typeof Box;
                  return (
                    <a key={id} href={"#" + id} className={"feature f-" + id}>
                      <div className="feature-img">
                        <img src={rel(img)} alt="" loading="lazy" />
                      </div>
                      <div className="feature-copy">
                        <Icon />
                        <h3>{name}</h3>
                        <p>{desc}</p>
                      </div>
                    </a>
                  );
                })}
              </div>
            </>
          )}
          {isInstrument && (
            <>
              <div className="page-intro">
                <div className="eyebrow">
                  <span className="line" />
                  {t("INTERACTIVE NEUROANATOMY", "NEUROANATOMÍA INTERACTIVA")}
                </div>
                <h1>{title}</h1>
                <p>
                  {page === "explorer"
                    ? t(
                        "Rotate the specimen or select a region to inspect its anatomy.",
                        "Gira el espécimen o elige una región para examinar su anatomía.",
                      )
                    : t(
                        "Explore how a traveling signal can be represented across a region.",
                        "Explora cómo se puede representar una señal que recorre una región.",
                      )}
                </p>
              </div>
              <div className="instrument-bar">
                <span
                  className={
                    "mode-tag " + (page === "activity" ? "educational" : "")
                  }
                >
                  <i />
                  {page === "activity"
                    ? t("Educational Visualization", "Visualización educativa")
                    : t(
                        "Anatomical reconstruction",
                        "Reconstrucción anatómica",
                      )}
                </span>
                <button
                  className="quiet-button"
                  aria-expanded={panel}
                  onClick={() => setPanel(!panel)}
                >
                  {panel ? (
                    <PanelRightClose size={16} />
                  ) : (
                    <PanelRightOpen size={16} />
                  )}{" "}
                  {t("Inspector", "Inspector")}
                </button>
              </div>
              <div className={"instrument " + (panel ? "with-panel" : "")}>
                <Viewport
                  key="instrument"
                  opts={opts}
                  pick={select}
                  lang={lang}
                  restart={epoch}
                />
                {panel && (
                  <aside className="inspector">
                    <div className="inspector-title">
                      <Settings2 size={17} />
                      <h2>
                        {page === "activity"
                          ? t("Signal controls", "Controles de señal")
                          : t("Region inspector", "Inspector de regiones")}
                      </h2>
                    </div>
                    {page === "activity" && (
                      <>
                        <label className="field">
                          {t("Stimulus example", "Ejemplo de estímulo")}
                          <select
                            value={preset}
                            onChange={(e) => {
                              const v = e.target.value;
                              setPreset(v);
                              setSelected(
                                (
                                  {
                                    visual: "optic",
                                    odor: "antennal",
                                    motor: "central",
                                  } as Record<string, RegionId>
                                )[v] ?? null,
                              );
                              setHidden([]);
                            }}
                          >
                            <option value="all">
                              {t("Whole brain", "Cerebro completo")}
                            </option>
                            <option value="visual">
                              {t(
                                "Visual · moving edge",
                                "Visual · borde móvil",
                              )}
                            </option>
                            <option value="odor">
                              {t("Olfactory · odor", "Olfativo · olor")}
                            </option>
                            <option value="motor">
                              {t("Motor · turning", "Motor · giro")}
                            </option>
                            {preset === "custom" && (
                              <option value="custom">
                                {t("Manual selection", "Selección manual")}
                              </option>
                            )}
                          </select>
                        </label>
                        <label className="field">
                          {t("Speed", "Velocidad")}{" "}
                          <output>{speed.toFixed(1)}×</output>
                          <input
                            type="range"
                            min=".2"
                            max="3"
                            step=".1"
                            value={speed}
                            onChange={(e) => setSpeed(+e.target.value)}
                          />
                        </label>
                        <label className="field">
                          {t("Signal intensity", "Intensidad de señal")}{" "}
                          <output>{Math.round(intensity * 100)}%</output>
                          <input
                            type="range"
                            min=".1"
                            max="1"
                            step=".05"
                            value={intensity}
                            onChange={(e) => setIntensity(+e.target.value)}
                          />
                        </label>
                        <div className="pair">
                          <button
                            className="small-button"
                            onClick={() => {
                              if (reduced) {
                                toggleMotion();
                                setPlaying(true);
                              } else setPlaying(!playing);
                            }}
                          >
                            {playing && !reduced ? (
                              <Pause size={15} />
                            ) : (
                              <Play size={15} />
                            )}{" "}
                            {playing && !reduced
                              ? t("Pause", "Pausar")
                              : t("Play", "Reproducir")}
                          </button>
                          <button
                            className="small-button"
                            onClick={() => restart((e) => e + 1)}
                          >
                            <RotateCcw size={15} />
                            {t("Restart", "Reiniciar")}
                          </button>
                        </div>
                      </>
                    )}
                    <div className="group-label">
                      {t("ANATOMICAL REGIONS", "REGIONES ANATÓMICAS")}
                    </div>
                    <div className="region-list">
                      <button
                        className={"whole " + (!selected ? "chosen" : "")}
                        onClick={() => select(null)}
                      >
                        <ScanLine size={15} />
                        {t("Whole brain", "Cerebro completo")}
                        {!selected && <Check size={14} />}
                      </button>
                      {regions.map((r) => (
                        <div className="layer-row" key={r.id}>
                          <button
                            onClick={() => select(r.id)}
                            className={selected === r.id ? "chosen" : ""}
                            aria-pressed={selected === r.id}
                          >
                            <Chip color={palette[r.id]} />
                            {r.name[lang]}
                          </button>
                          <button
                            className="eye"
                            aria-label={
                              t("Visibility: ", "Visibilidad: ") + r.name[lang]
                            }
                            aria-pressed={!hidden.includes(r.id)}
                            title={t(
                              "Toggle visibility",
                              "Alternar visibilidad",
                            )}
                            onClick={() =>
                              setHidden((v) =>
                                v.includes(r.id)
                                  ? v.filter((x) => x !== r.id)
                                  : [...v, r.id],
                              )
                            }
                          >
                            {hidden.includes(r.id) ? <EyeOff /> : <Eye />}
                          </button>
                        </div>
                      ))}
                    </div>
                    {page === "explorer" && (
                      <>
                        <label className="field">
                          {t("Surface opacity", "Opacidad de superficie")}
                          <output>{Math.round(opacity * 100)}%</output>
                          <input
                            type="range"
                            min=".05"
                            max="1"
                            step=".05"
                            value={opacity}
                            onChange={(e) => setOpacity(+e.target.value)}
                          />
                        </label>
                        <label className="check">
                          <input
                            type="checkbox"
                            checked={neurons}
                            onChange={(e) => setNeurons(e.target.checked)}
                          />
                          {t(
                            "Traces & synaptic contacts",
                            "Trazos y contactos sinápticos",
                          )}
                        </label>
                        {neurons && (
                          <ConnectionPicker
                            value={pair}
                            onChange={setPair}
                            lang={lang}
                          />
                        )}
                        <label className="color-field">
                          {t("Color · ", "Color · ")}
                          {regionTitle(selected ?? "other")}
                          <input
                            aria-label={t("Region color", "Color de la región")}
                            type="color"
                            value={palette[selected ?? "other"]}
                            onChange={(e) =>
                              setPalette({
                                ...palette,
                                [selected ?? "other"]: e.target.value,
                              })
                            }
                          />
                        </label>
                      </>
                    )}
                  </aside>
                )}
              </div>
              <div className="context-box">
                <div className="context-mark">
                  {page === "activity" ? <FlaskConical /> : <Scan />}
                </div>
                <div>
                  <h2>
                    {page === "activity"
                      ? t("About these signals", "Sobre estas señales")
                      : current
                        ? current.name[lang]
                        : t("Reading the specimen", "Cómo leer el espécimen")}
                  </h2>
                  <p>
                    {page === "activity"
                      ? t(
                          "Light pulses are illustrative. Speed and intensity control the graphics. They do not measure firing rates or predict a fly’s response.",
                          "Los pulsos de luz son ilustrativos. La velocidad y la intensidad controlan los gráficos. No miden tasas de disparo ni predicen la respuesta de la mosca.",
                        )
                      : current
                        ? current.description[lang]
                        : t(
                            "Colored surfaces outline annotated brain regions. Fine pale branches trace sampled neurons, and bright contact points mark recorded synapses in the sample.",
                            "Las superficies coloreadas delimitan regiones anatómicas. Las ramas claras trazan neuronas de la muestra y los puntos brillantes marcan sinapsis registradas entre ellas.",
                          )}
                  </p>
                  {current && (
                    <a
                      className="inline-link"
                      href={current.source}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {current.reference}
                      <ExternalLink size={13} />
                    </a>
                  )}
                </div>
              </div>
            </>
          )}
          {page === "atlas" && (
            <>
              <div className="page-intro">
                <div className="eyebrow">
                  <span className="line" />
                  {t("ANATOMICAL FIELD GUIDE", "GUÍA ANATÓMICA")}
                </div>
                <h1>{title}</h1>
                <p>
                  {t(
                    "Five regions, from sensory input to navigation. Each plate highlights the structure in its anatomical context.",
                    "Cinco regiones, desde la entrada sensorial hasta la navegación. Cada lámina destaca la estructura en su contexto anatómico.",
                  )}
                </p>
              </div>
              <div className="atlas-grid">
                {regions.map((r) => (
                  <article className="atlas-card" key={r.id}>
                    <a
                      href={"#explorer/" + r.id}
                      className="plate"
                      aria-label={t("Locate ", "Localizar ") + r.name[lang]}
                    >
                      <img
                        src={rel("regions/" + r.id + ".webp")}
                        alt={r.name[lang]}
                        loading="lazy"
                      />
                      <span
                        className="plate-swatch"
                        style={{ backgroundColor: r.color }}
                      />
                    </a>
                    <div className="cardbody">
                      <h2>{r.name[lang]}</h2>
                      <span className="location">
                        <ScanLine size={14} />
                        {r.location[lang]}
                      </span>
                      <p>{r.description[lang]}</p>
                      <a
                        className="inline-link"
                        href={r.source}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {r.reference}
                        <ExternalLink size={12} />
                      </a>
                      <a
                        className="small-button locate"
                        href={"#explorer/" + r.id}
                      >
                        <Box size={15} />
                        {t("Locate in explorer", "Localizar en el explorador")}
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}
          {page === "gallery" && (
            <>
              <div className="page-intro">
                <div className="eyebrow">
                  <span className="line" />
                  {t("SCIENTIFIC IMAGING", "IMÁGENES CIENTÍFICAS")}
                </div>
                <h1>{t("Specimen gallery", "Galería de especímenes")}</h1>
                <p>
                  {t(
                    "From a single synapse to a whole brain. Open an image to see the full plate, its author, and its source.",
                    "Desde una sinapsis hasta un cerebro completo. Abre una imagen para ver la lámina, su autoría y su fuente.",
                  )}
                </p>
              </div>
              <div className="filters">
                {groups.map(([id, label]) => (
                  <button
                    className={galleryFilter === id ? "active" : ""}
                    key={id}
                    onClick={() => setGalleryFilter(id)}
                    aria-pressed={galleryFilter === id}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <div className="gallery-grid">
                {gallery
                  .filter(
                    (g) =>
                      galleryFilter === "all" ||
                      imageGroup(g.id) === galleryFilter,
                  )
                  .map((g) => (
                    <button
                      key={g.id}
                      className="gallery-card"
                      onClick={() => setPhoto(g)}
                    >
                      <div className="gallery-image">
                        <img
                          loading="lazy"
                          src={rel(g.image)}
                          alt={g.title[lang]}
                        />
                        <span>
                          <Plus size={16} />
                        </span>
                      </div>
                      <div>
                        <span className="micro">
                          {groups.find((v) => v[0] === imageGroup(g.id))?.[1]}
                        </span>
                        <h2>{g.title[lang]}</h2>
                        <small>{g.license}</small>
                      </div>
                    </button>
                  ))}
              </div>
              <dialog
                ref={dialog}
                onCancel={() => setPhoto(null)}
                onClose={() => setPhoto(null)}
                onClick={(e) => {
                  if (e.target === e.currentTarget) setPhoto(null);
                }}
                aria-labelledby="photo-title"
              >
                {photo && (
                  <div className="lightbox">
                    <button
                      className="close iconbtn"
                      aria-label={t("Close image", "Cerrar imagen")}
                      onClick={() => setPhoto(null)}
                    >
                      <X />
                    </button>
                    <img src={rel(photo.image)} alt={photo.title[lang]} />
                    <div>
                      <h2 id="photo-title">{photo.title[lang]}</h2>
                      <p>{photo.description[lang]}</p>
                      <strong>{photo.author}</strong>
                      <div className="photo-links">
                        <a href={photo.source} target="_blank" rel="noreferrer">
                          {t("Original source", "Fuente original")}{" "}
                          <ExternalLink size={13} />
                        </a>
                        <a
                          href={photo.licenseUrl}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {photo.license} <ExternalLink size={13} />
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </dialog>
            </>
          )}
          {page === "sources" && <SourcePage lang={lang} />}
          <footer>
            <span>
              <i className="tiny-fly" />
              FlyScope <small>v1.0.0-beta.1</small>
            </span>
            {page !== "sources" && sourcesNav}
          </footer>
        </main>
      </div>
    </div>
  );
}
