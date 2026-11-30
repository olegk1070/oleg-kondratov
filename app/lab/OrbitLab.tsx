"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import {
  ArrowLeft, Copy, Download, Pause, Play, RotateCcw, Shuffle,
  Sparkles, CircleDot, Orbit
} from "lucide-react";
import { OrbitVariantOne, OrbitVariantTwo, OrbitVariantThree } from "./OrbitVariants";
import "./orbit-visual.css";
import "./orbit-lab.css";

const DEFAULTS = {
  variant: 2,
  outerR: 210,
  innerR: 120,
  speed: 0,
  glow: 55,
  scale: 100,
  alpha: 92,
  stars: true,
  rings: true,
  paused: false
};
type State = typeof DEFAULTS;

function htmlToTsx(html: string) {
  return html
    .replace(/\sclass=/g, " className=")
    .replace(/style="([^"]*)"/g, (_m, s: string) =>
      `style={{${s.split(";").map(d => d.trim()).filter(Boolean).map(d => {
        const i = d.indexOf(":");
        return `"${d.slice(0, i).trim()}": "${d.slice(i + 1).trim()}"`;
      }).join(", ")}}}`)
    .replace(/stroke-width=/g, "strokeWidth=")
    .replace(/stroke-linecap=/g, "strokeLinecap=")
    .replace(/stroke-linejoin=/g, "strokeLinejoin=");
}

export default function OrbitLab() {
  const [s, setS] = useState<State>(DEFAULTS);
  const [toast, setToast] = useState("");
  const stageRef = useRef<HTMLDivElement>(null);
  const set = (patch: Partial<State>) => setS(p => ({ ...p, ...patch }));

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  const buildTsx = () => {
    const node = stageRef.current?.querySelector(".hero-visual");
    if (!node) return "";
    const clone = node.cloneNode(true) as HTMLElement;
    if (!s.stars) clone.querySelector(".hero-stars")?.remove();
    if (!s.rings) clone.querySelectorAll(".visual-orbit").forEach(n => n.remove());
    const flags = `hero-visual${s.speed > 0 ? " is-spinning" : ""}${s.paused ? " is-paused" : ""}`;
    const vars = `"--outer-r": "${s.outerR}px", "--inner-r": "${s.innerR}px", "--spin": "${s.speed}s", "--glow": ${s.glow}, "--card-scale": ${s.scale / 100}, "--surface": ${s.alpha / 100}`;
    return `<div className="${flags}" style={{${vars}}}>\n${htmlToTsx(clone.innerHTML)}\n</div>`;
  };

  const copyTsx = async () => {
    const code = buildTsx();
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = code;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setToast("JSX текущего варианта скопирован");
  };

  const downloadTsx = () => {
    const blob = new Blob([buildTsx()], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `orbit-variant-${s.variant}.tsx`;
    a.click();
    URL.revokeObjectURL(url);
    setToast(`Файл orbit-variant-${s.variant}.tsx сохранён`);
  };

  const randomize = () => {
    const outerR = 150 + Math.round(Math.random() * 100);
    setS({
      variant: 1 + Math.floor(Math.random() * 3),
      outerR,
      innerR: Math.min(outerR - 50, 90 + Math.round(Math.random() * 70)),
      speed: [0, 24, 40, 64, 90][Math.floor(Math.random() * 5)],
      glow: 20 + Math.round(Math.random() * 70),
      scale: 85 + Math.round(Math.random() * 30),
      alpha: 70 + Math.round(Math.random() * 30),
      stars: Math.random() > 0.2,
      rings: Math.random() > 0.2,
      paused: false
    });
    setToast("Параметры случайны");
  };

  const stageVars = {
    "--outer-r": `${s.outerR}px`,
    "--inner-r": `${s.innerR}px`,
    "--spin": `${s.speed}s`,
    "--glow": s.glow,
    "--card-scale": s.scale / 100,
    "--surface": s.alpha / 100
  } as CSSProperties;

  const stageClass =
    `lab-stage${s.speed > 0 ? " is-spinning" : ""}${s.paused ? " is-paused" : ""}` +
    `${s.stars ? "" : " no-stars"}${s.rings ? "" : " no-rings"}`;
  const Variant = s.variant === 1 ? OrbitVariantOne : s.variant === 2 ? OrbitVariantTwo : OrbitVariantThree;

  return (
    <div className="lab">
      <div className={stageClass} style={stageVars} ref={stageRef}>
        <Variant />
      </div>

      <aside className="lab-rail">
        <header className="lab-head">
          <Link className="lab-back" href="/"><ArrowLeft size={14} /> На сайт</Link>
          <span className="lab-eyebrow">ORBIT LAB</span>
          <h1>Орбиты направлений</h1>
          <p>Три схемы размещения. Всё применяется сразу.</p>
        </header>

        <div className="lab-group">
          <span className="lab-label">Вариант</span>
          <div className="lab-seg" role="group" aria-label="Схема размещения">
            {[1, 2, 3].map(v => (
              <button
                key={v}
                type="button"
                aria-pressed={s.variant === v}
                className={s.variant === v ? "on" : ""}
                onClick={() => set({ variant: v })}
              >
                {v === 1 ? "Треугольник" : v === 2 ? "Бока + низ" : "Ядро"}
              </button>
            ))}
          </div>
        </div>

        <div className="lab-group">
          <label className="lab-label">Радиус внешней орбиты <b>{s.outerR}px</b></label>
          <input type="range" min={140} max={260} value={s.outerR} onChange={e => set({ outerR: +e.target.value })} />
          <label className="lab-label">Радиус внутренней орбиты <b>{s.innerR}px</b></label>
          <input type="range" min={80} max={170} value={s.innerR} onChange={e => set({ innerR: +e.target.value })} />
          <label className="lab-label">Период вращения <b>{s.speed === 0 ? "выкл" : `${s.speed}с`}</b></label>
          <input type="range" min={0} max={120} step={4} value={s.speed} onChange={e => set({ speed: +e.target.value })} />
          <label className="lab-label">Свечение <b>{s.glow}</b></label>
          <input type="range" min={0} max={100} value={s.glow} onChange={e => set({ glow: +e.target.value })} />
          <label className="lab-label">Масштаб карточек <b>{s.scale}%</b></label>
          <input type="range" min={80} max={120} value={s.scale} onChange={e => set({ scale: +e.target.value })} />
          <label className="lab-label">Плотность поверхности <b>{s.alpha}%</b></label>
          <input type="range" min={60} max={100} value={s.alpha} onChange={e => set({ alpha: +e.target.value })} />
        </div>

        <div className="lab-group lab-toggles">
          <button type="button" aria-pressed={s.stars} className={s.stars ? "on" : ""} onClick={() => set({ stars: !s.stars })}>
            <Sparkles size={15} /> Звёзды
          </button>
          <button type="button" aria-pressed={s.rings} className={s.rings ? "on" : ""} onClick={() => set({ rings: !s.rings })}>
            <CircleDot size={15} /> Кольца
          </button>
          <button
            type="button"
            aria-pressed={s.paused}
            className={s.paused ? "on" : ""}
            onClick={() => set({ paused: !s.paused })}
            disabled={s.speed === 0}
          >
            {s.paused ? <Play size={15} /> : <Pause size={15} />} {s.paused ? "Продолжить" : "Пауза"}
          </button>
        </div>

        <div className="lab-group lab-actions">
          <button type="button" onClick={() => { setS(DEFAULTS); setToast("Сброшено к значениям по умолчанию"); }}>
            <RotateCcw size={15} /> Сброс
          </button>
          <button type="button" onClick={randomize}><Shuffle size={15} /> Случайно</button>
          <button type="button" className="primary" onClick={copyTsx}><Copy size={15} /> Копировать JSX</button>
          <button type="button" className="primary" onClick={downloadTsx}><Download size={15} /> Скачать .tsx</button>
        </div>

        <footer className="lab-foot"><Orbit size={14} /> Экспорт отдаёт JSX в текущем состоянии параметров.</footer>
      </aside>

      {toast && <div className="lab-toast" role="status">{toast}</div>}
    </div>
  );
}