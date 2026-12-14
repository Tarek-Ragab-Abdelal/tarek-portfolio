"use client";

import { CSSProperties, KeyboardEvent, useEffect, useRef, useState } from "react";
import { careerTrace } from "@/lib/portfolio-data";

// Node x positions inside the 1000-unit viewBox. The trace runs between them with
// 45-degree jogs, the way copper traces route on a PCB.
const NODE_X = [100, 300, 500, 700, 900];
const BASE_Y = 44;
const JOG_Y = 24;
const LEAD = 80; // from x=20 to the first node

function buildTracePath(): string {
  let d = `M 20 ${BASE_Y} H ${NODE_X[0]}`;
  for (let i = 0; i < NODE_X.length - 1; i++) {
    const a = NODE_X[i];
    const b = NODE_X[i + 1];
    d += ` H ${a + 50} L ${a + 70} ${JOG_Y} H ${b - 70} L ${b - 50} ${BASE_Y} H ${b}`;
  }
  return `${d} H 980`;
}

const TRACE_PATH = buildTracePath();
// Each hop between nodes: two 50-unit runs, two 45-degree jogs and the top run.
const HOP = 50 + 20 * Math.SQRT2 + (NODE_X[1] - NODE_X[0] - 140) + 20 * Math.SQRT2 + 50;
const TOTAL = LEAD * 2 + HOP * (NODE_X.length - 1);
const lengthTo = (i: number) => LEAD + HOP * i;

export function SignalTrace() {
  const last = careerTrace.length - 1;
  const [selected, setSelected] = useState(last);
  const [offscreen, setOffscreen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Pause the pulse whenever the panel is off-screen.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setOffscreen(!entry.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const select = (i: number, focus = false) => {
    setSelected(i);
    if (focus) tabRefs.current[i]?.focus();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const keys: Record<string, number> = {
      ArrowRight: Math.min(last, selected + 1),
      ArrowDown: Math.min(last, selected + 1),
      ArrowLeft: Math.max(0, selected - 1),
      ArrowUp: Math.max(0, selected - 1),
      Home: 0,
      End: last
    };
    if (e.key in keys) {
      e.preventDefault();
      select(keys[e.key], true);
    }
  };

  const node = careerTrace[selected];
  const lit = lengthTo(selected);

  return (
    <div
      ref={rootRef}
      className={`panel-grid relative overflow-hidden rounded-2xl border border-line bg-surface/70 ${offscreen ? "is-offscreen" : ""}`}
    >
      <div className="flex items-center justify-between border-b border-line px-5 py-3 font-mono text-xs text-muted">
        <span>Career trace</span>
        <span className="tabular-nums">2021 – now</span>
      </div>

      <div className="px-5 pb-6 pt-4">
        {/* Desktop: the routed trace, lit from the start up to the selected stage */}
        <svg viewBox="0 0 1000 64" className="hidden h-auto w-full md:block" aria-hidden="true">
          <path d={TRACE_PATH} fill="none" stroke="#2a2f3b" strokeWidth="2" />
          <path
            d={TRACE_PATH}
            fill="none"
            stroke="#b9802c"
            strokeWidth="2"
            strokeDasharray={`${TOTAL} ${TOTAL}`}
            className="trace-lit"
            style={{ strokeDashoffset: TOTAL - lit }}
          />
          <path
            key={selected}
            d={TRACE_PATH}
            fill="none"
            stroke="#f2a93b"
            strokeWidth="2.5"
            strokeLinecap="square"
            strokeDasharray={`40 ${TOTAL * 2}`}
            className="trace-pulse"
            style={
              {
                "--pulse-to": `${-(lit - 40)}`,
                "--pulse-dur": `${Math.max(1.4, lit / 320)}s`
              } as CSSProperties
            }
          />
          {NODE_X.map((x, i) => {
            const isSel = i === selected;
            const powered = i <= selected;
            return (
              <g key={x} className="cursor-pointer" onPointerEnter={() => select(i)} onClick={() => select(i)}>
                <rect x={x - 22} y={BASE_Y - 22} width="44" height="44" fill="transparent" />
                <rect
                  x={x - 10}
                  y={BASE_Y - 10}
                  width="20"
                  height="20"
                  fill="none"
                  stroke="#f2a93b"
                  strokeOpacity={isSel ? 0.35 : 0}
                  strokeWidth="1"
                  className="transition-[stroke-opacity] duration-300"
                />
                <rect
                  x={x - 6}
                  y={BASE_Y - 6}
                  width="12"
                  height="12"
                  fill={isSel ? "#f2a93b" : "#0b0d14"}
                  stroke={powered ? "#f2a93b" : "#5b6273"}
                  strokeWidth="1.5"
                  className="transition-colors duration-300"
                />
              </g>
            );
          })}
        </svg>

        <div role="tablist" aria-label="Career stages" className="relative mt-1 grid md:mt-3 md:grid-cols-5">
          {/* Mobile: vertical trace, lit down to the selected stage */}
          <span aria-hidden="true" className="absolute bottom-7 left-[3px] top-7 w-px bg-[#2a2f3b] md:hidden" />
          <span
            aria-hidden="true"
            className="trace-lit-y absolute bottom-7 left-[3px] top-7 w-px origin-top bg-accent-dim md:hidden"
            style={{ transform: `scaleY(${selected / last})` }}
          />
          {careerTrace.map((n, i) => {
            const isSel = i === selected;
            const powered = i <= selected;
            return (
              <button
                key={n.year + n.title}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`career-tab-${i}`}
                aria-selected={isSel}
                aria-controls="career-panel"
                tabIndex={isSel ? 0 : -1}
                onClick={() => select(i)}
                onPointerEnter={(e) => e.pointerType === "mouse" && select(i)}
                onFocus={() => select(i)}
                onKeyDown={onKeyDown}
                className="group relative flex h-14 items-center gap-4 rounded-lg text-left outline-offset-2 md:h-auto md:flex-col md:gap-0 md:px-2 md:py-2 md:text-center"
              >
                <span
                  aria-hidden="true"
                  className={`pad relative shrink-0 transition-colors duration-300 md:hidden ${
                    isSel ? "bg-accent" : powered ? "" : "pad-muted"
                  }`}
                />
                <span className="flex items-baseline gap-3 md:block">
                  <span
                    className={`font-mono text-xs tabular-nums transition-colors duration-200 md:block ${
                      isSel ? "text-accent" : "text-muted"
                    }`}
                  >
                    {n.year}
                  </span>
                  <span
                    className={`text-sm font-medium transition-colors duration-200 md:mt-1 md:block ${
                      isSel ? "text-ink" : "text-soft group-hover:text-ink"
                    }`}
                  >
                    {n.title}
                  </span>
                </span>
                <span className="mt-1 hidden text-xs leading-5 text-muted md:block">{n.stack}</span>
              </button>
            );
          })}
        </div>

        <div
          id="career-panel"
          role="tabpanel"
          aria-labelledby={`career-tab-${selected}`}
          aria-live="polite"
          className="mt-5 border-t border-line pt-5 md:mt-6"
        >
          <div key={selected} className="rise grid gap-5 md:grid-cols-[1.4fr_1fr] md:gap-10">
            <div>
              <p className="font-mono text-xs tabular-nums text-accent">{node.period}</p>
              <p className="mt-1.5 text-lg font-medium text-ink">{node.title}</p>
              <p className="mt-2 max-w-xl text-sm leading-6 text-soft">{node.summary}</p>
            </div>
            <div>
              <ul className="space-y-2 text-sm text-soft">
                {node.roles.map((r) => (
                  <li key={r} className="flex gap-3">
                    <span aria-hidden="true" className="pad pad-muted mt-[7px] shrink-0" />
                    {r}
                  </li>
                ))}
              </ul>
              <p className="mt-3 font-mono text-xs text-muted">{node.stack}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
