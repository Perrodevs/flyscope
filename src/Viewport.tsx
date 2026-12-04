import { useEffect, useRef, useState } from "react";
import {
  Minus,
  Plus,
  RotateCcw,
  Move,
  Maximize,
  Minimize,
  LoaderCircle,
  Keyboard,
  ScanLine,
} from "lucide-react";
import { regions } from "./science";
import type { SceneOptions, CameraAction, RegionId } from "./model";
interface Props {
  opts: SceneOptions;
  pick: (r: RegionId) => void;
  lang: number;
  compact?: boolean;
  restart?: number;
}
export default function Viewport({
  opts,
  pick,
  lang,
  compact = false,
  restart = 0,
}: Props) {
  const host = useRef<HTMLDivElement>(null),
    panel = useRef<HTMLElement>(null);
  const current = useRef(opts),
    onPick = useRef(pick);
  current.current = opts;
  onPick.current = pick;
  const control = useRef<((a: CameraAction | "restart") => void) | undefined>(
    undefined,
  );
  const [status, setStatus] = useState<"loading" | "ready" | "fallback">(
      "loading",
    ),
    [help, setHelp] = useState(false),
    [full, setFull] = useState(false);
  const [hover, setHover] = useState<{
    id: RegionId;
    x: number;
    y: number;
  } | null>(null);
  const fallbackRegion = regions.find((r) => r.id === opts.selected);
  const t = (a: string, b: string) => (lang ? b : a);
  useEffect(() => {
    const abort = new AbortController();
    const fail = () => {
      if (!abort.signal.aborted) {
        setStatus("fallback");
        abort.abort();
      }
    };
    const node = host.current!;
    node.addEventListener("webglcontextlost", fail, true);
    import("./renderer")
      .then((m) =>
        m.mountBrain(
          node,
          () => current.current,
          (r) => onPick.current(r),
          abort.signal,
          (id, x, y) => setHover(id ? { id, x, y } : null),
        ),
      )
      .then((fn) => {
        if (!abort.signal.aborted && fn) {
          control.current = fn;
          setStatus("ready");
        }
      })
      .catch(fail);
    return () => {
      abort.abort();
      control.current = undefined;
      node.removeEventListener("webglcontextlost", fail, true);
    };
  }, []);
  useEffect(() => {
    control.current?.("restart");
  }, [restart]);
  useEffect(() => {
    const change = () => setFull(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", change);
    return () => document.removeEventListener("fullscreenchange", change);
  }, []);
  const toggleFull = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else if (panel.current?.requestFullscreen)
        await panel.current.requestFullscreen();
      else setFull((v) => !v);
    } catch {
      setFull((v) => !v);
    }
  };
  const keys = (e: React.KeyboardEvent) => {
    if (e.target instanceof HTMLButtonElement) return;
    const map: Record<string, CameraAction> = {
      ArrowLeft: e.shiftKey ? "panLeft" : "left",
      ArrowRight: e.shiftKey ? "panRight" : "right",
      ArrowUp: e.shiftKey ? "panUp" : "up",
      ArrowDown: e.shiftKey ? "panDown" : "down",
      "+": "in",
      "=": "in",
      "-": "out",
      r: "reset",
      R: "reset",
    };
    if (map[e.key]) {
      e.preventDefault();
      control.current?.(map[e.key]);
    }
    if (e.key === "Escape") {
      setHelp(false);
      if (!document.fullscreenElement) setFull(false);
    }
  };
  const button = (icon: React.ReactNode, title: string, fn: () => void) => (
    <button type="button" aria-label={title} title={title} onClick={fn}>
      {icon}
    </button>
  );
  return (
    <section
      ref={panel}
      className={
        "viewport " + (compact ? "compact " : "") + (full ? "full" : "")
      }
      tabIndex={0}
      onKeyDown={keys}
      aria-label={t("Interactive brain model", "Modelo cerebral interactivo")}
    >
      <div className="stage-grid" aria-hidden="true" />
      <div className="stage-rails" aria-hidden="true" />
      <div className="stage-label">
        <span className="micro">
          <ScanLine size={14} />
          {t("SPECIMEN VIEW", "VISTA DEL ESPÉCIMEN")}
        </span>
        <span className="stage-id">FAFB · v783</span>
      </div>
      <div className="canvas-host" ref={host} />
      {hover && (
        <span
          className="hover-label"
          style={{ left: hover.x + 8, top: hover.y + 24 }}
        >
          {regions.find((r) => r.id === hover.id)?.name[lang]}
        </span>
      )}
      {status === "loading" && (
        <div className="stage-state" role="status">
          <LoaderCircle className="spin" />
          {t("Loading anatomy…", "Cargando anatomía…")}
        </div>
      )}
      {status === "fallback" && (
        <div className="stage-fallback">
          <img
            src={
              import.meta.env.BASE_URL +
              (fallbackRegion
                ? "regions/" + fallbackRegion.id + ".webp"
                : "gallery/whole-brain.webp")
            }
            alt={
              fallbackRegion
                ? fallbackRegion.name[lang]
                : t(
                    "FlyWire whole-brain reconstruction by Philipp Schlegel",
                    "Reconstrucción cerebral de FlyWire por Philipp Schlegel",
                  )
            }
          />
          <span>
            {t(
              "Static reconstruction · 3D unavailable",
              "Reconstrucción estática · 3D no disponible",
            )}{" "}
            ·{" "}
            <a href={fallbackRegion ? "#sources" : "#gallery"}>
              {t("Image credits", "Créditos")}
            </a>
          </span>
        </div>
      )}
      {!compact && status === "ready" && (
        <div className="stage-tools">
          {button(<Plus />, t("Zoom in", "Acercar"), () =>
            control.current?.("in"),
          )}
          {button(<Minus />, t("Zoom out", "Alejar"), () =>
            control.current?.("out"),
          )}
          {button(
            <RotateCcw />,
            t("Reset camera (R)", "Restablecer cámara (R)"),
            () => control.current?.("reset"),
          )}
          {button(
            full ? <Minimize /> : <Maximize />,
            t("Full screen", "Pantalla completa"),
            toggleFull,
          )}
        </div>
      )}
      <div className="stage-foot">
        <span>
          <i className="lamp" />
          {status === "fallback"
            ? t("STATIC PLATE", "LÁMINA ESTÁTICA")
            : opts.activity
              ? t("ILLUSTRATIVE SIGNALS", "SEÑALES ILUSTRATIVAS")
              : t("ANATOMICAL SURFACES", "SUPERFICIES ANATÓMICAS")}
        </span>
        {status === "ready" && (
          <button
            onClick={() => setHelp((v) => !v)}
            aria-expanded={help}
            title={t("Camera controls", "Controles de cámara")}
          >
            <Move size={13} />
            {t("Drag to rotate", "Arrastra para girar")}
          </button>
        )}
      </div>
      {help && (
        <div className="help">
          <b>
            <Keyboard size={16} />
            {t("Camera controls", "Controles de cámara")}
          </b>
          <p>
            {t(
              "Drag to orbit. Scroll or pinch to zoom. Use two fingers or right-drag to pan.",
              "Arrastra para rotar. Usa la rueda o pellizca para acercar. Desplaza con dos dedos o arrastra con el botón derecho.",
            )}
          </p>
          <p>
            {t(
              "With the viewer focused, use arrows to rotate, Shift + arrows to pan, + / − to zoom and R to reset.",
              "Con el visor enfocado, usa las flechas para girar, Mayús + flechas para desplazar, + / − para el zoom y R para restablecer.",
            )}
          </p>
          <button onClick={() => setHelp(false)}>{t("Close", "Cerrar")}</button>
        </div>
      )}
    </section>
  );
}
