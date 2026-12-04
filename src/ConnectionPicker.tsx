import { useEffect, useState } from "react";
import { anatomy } from "./model";
type Pair = { key: string; pre: string; post: string; count: number };
export function ConnectionPicker({
  lang,
  value,
  onChange,
}: {
  lang: number;
  value: string;
  onChange: (v: string) => void;
}) {
  const [pairs, setPairs] = useState<Pair[]>([]);
  useEffect(() => {
    let active = true;
    anatomy()
      .then((data) => {
        const pairs = new Map<string, Pair>();
        for (const { pre, post } of data.synapses) {
          const key = pre + "/" + post;
          const pair = pairs.get(key) ?? { key, pre, post, count: 0 };
          pair.count++;
          pairs.set(key, pair);
        }
        if (active) setPairs([...pairs.values()]);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);
  if (!pairs.length) return null;
  const current = pairs.find((p) => p.key === value);
  return (
    <div className="connection">
      <label className="field">
        {lang ? "Conexión de muestra" : "Sample connection"}
        <select value={value} onChange={(e) => onChange(e.target.value)}>
          <option value="">
            {lang ? "Las 19 neuronas" : "All 19 neurons"}
          </option>
          {pairs.map((p) => (
            <option key={p.key} value={p.key}>
              …{p.pre.slice(-6)} → …{p.post.slice(-6)}
            </option>
          ))}
        </select>
      </label>
      {current && (
        <div className="pair-detail">
          <span>
            <b className="pre">{lang ? "Emite" : "Sends"}</b> {current.pre}
          </span>
          <span>
            <b className="post">{lang ? "Recibe" : "Receives"}</b>{" "}
            {current.post}
          </span>
          <small>
            {current.count}{" "}
            {lang
              ? "sitios de contacto en la muestra"
              : "sampled contact sites"}
          </small>
        </div>
      )}
    </div>
  );
}
