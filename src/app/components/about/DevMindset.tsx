"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { PRINCIPLES } from "@/lib/about";
import Reveal from "@/app/components/effects/Reveal";
import styles from "./about.module.css";

function FocusRingArt() {
  return (
    <svg aria-hidden="true" viewBox="0 0 400 300" className={styles.art}>
      <title>A focus ring moving through a form in order</title>
      <rect x="50" y="30" width="300" height="240" />
      <path d="M50 64H350" />
      <rect x="80" y="90" width="240" height="34" />
      <rect x="80" y="144" width="240" height="34" />
      <rect x="80" y="204" width="110" height="36" />
      <rect className={styles.ring} x="75" y="85" width="250" height="44" />
      <text x="92" y="112">Name</text>
      <text x="92" y="166">Email</text>
      <text x="106" y="227">Continue</text>
    </svg>
  );
}

function ReuseArt() {
  return (
    <svg aria-hidden="true" viewBox="0 0 400 300" className={styles.art}>
      <title>One component reused across a structured tree</title>
      <path className={styles.flow} d="M200 70V120M200 120H80V170M200 120V170M200 120H320V170" />
      <rect x="140" y="30" width="120" height="40" />
      <text x="200" y="55" textAnchor="middle">{'<'}Page/{'>'}</text>
      <g className={styles.part}>
        <rect x="30" y="170" width="100" height="70" />
        <text x="80" y="210" textAnchor="middle">{'<'}Card/{'>'}</text>
      </g>
      <g className={`${styles.part} ${styles.p2}`}>
        <rect x="150" y="170" width="100" height="70" />
        <text x="200" y="210" textAnchor="middle">{'<'}Card/{'>'}</text>
      </g>
      <g className={`${styles.part} ${styles.p3}`}>
        <rect x="270" y="170" width="100" height="70" />
        <text x="320" y="210" textAnchor="middle">{'<'}Card/{'>'}</text>
      </g>
    </svg>
  );
}

function PartialArt() {
  return (
    <svg aria-hidden="true" viewBox="0 0 400 300" className={styles.art}>
      <title>Only the changed part of a layout re-rendering</title>
      <g>
        <rect x="40" y="40" width="100" height="60" />
        <rect x="150" y="40" width="100" height="60" />
        <rect x="260" y="40" width="100" height="60" />
        <rect x="40" y="110" width="100" height="60" />
        <rect className={styles.hot} x="150" y="110" width="100" height="60" />
        <rect x="260" y="110" width="100" height="60" />
      </g>
      <path className={styles.flow} d="M40 235H110L125 200L145 265L160 235H360" />
      <text x="40" y="288">update only what changed</text>
    </svg>
  );
}

function CycleArt() {
  return (
    <svg aria-hidden="true" viewBox="0 0 400 300" className={styles.art}>
      <title>A loop of learning, building, reviewing and refining</title>
      <circle className={styles.flow} cx="200" cy="150" r="90" />
      <g className={styles.runner}>
        <circle cx="200" cy="60" r="7" />
      </g>
      <text x="200" y="40" textAnchor="middle">LEARN</text>
      <text x="304" y="154">BUILD</text>
      <text x="200" y="272" textAnchor="middle">REVIEW</text>
      <text x="96" y="154" textAnchor="end">REFINE</text>
    </svg>
  );
}

const ARTS = [FocusRingArt, ReuseArt, PartialArt, CycleArt];

export default function DevMindset() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabs = useRef<HTMLButtonElement[]>([]);
  const panels = useRef<HTMLDivElement[]>([]);

  const select = useCallback(
    (index: number) => {
      tabs.current.forEach((t, i) => {
        const active = i === index;
        t.setAttribute("aria-selected", String(active));
        t.tabIndex = active ? 0 : -1;
        const panel = panels.current[i];
        if (panel) {
          panel.hidden = !active;
          panel.className = active ? styles.swap : "";
        }
      });
      setActiveIndex(index);
    },
    []
  );

  const handleKeydown = useCallback(
    (e: React.KeyboardEvent) => {
      const i = tabs.current.indexOf(document.activeElement as HTMLButtonElement);
      const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
      const next =
        step !== undefined
          ? (i + step + PRINCIPLES.length) % PRINCIPLES.length
          : { Home: 0, End: PRINCIPLES.length - 1 }[e.key as string];
      if (i < 0 || next === undefined) return;
      e.preventDefault();
      tabs.current[next].focus();
      select(next);
    },
    [select]
  );

  return (
    <section id="mindset" className={styles.section} aria-labelledby="mindset-title">
      <header className={styles.head}>
        <Reveal>
          <p className={styles.eyebrow}>&lt;BEHIND THE CODE/&gt; · 005</p>
        </Reveal>
        <Reveal>
            <h2 id="mindset-title">
              It&apos;s not just about making things work.<br />
              It&apos;s about making them work well.
            </h2>
        </Reveal>
      </header>
      <Reveal className={styles.mindset}>
        <div className={styles.principles} role="tablist" aria-label="Development philosophy" aria-orientation="vertical">
          {PRINCIPLES.map((p, i) => (
            <button
              key={p.key}
              type="button"
              role="tab"
              id={`m${i + 1}`}
              aria-controls={`v${i + 1}`}
              aria-selected={i === activeIndex}
              tabIndex={i === activeIndex ? 0 : -1}
              ref={(el) => {
                if (el) tabs.current[i] = el;
              }}
              onClick={() => select(i)}
              onKeyDown={handleKeydown}
            >
              <span className={styles.key}>{p.key}</span>
              <b>{p.title}</b>
              <span className={styles.more}>{p.more}</span>
            </button>
          ))}
        </div>
        <div className={styles.stage}>
          {PRINCIPLES.map((_, i) => {
            const Comp = ARTS[i];
            return (
              <div
                key={i}
                role="tabpanel"
                id={`v${i + 1}`}
                aria-labelledby={`m${i + 1}`}
                hidden={i !== activeIndex}
                ref={(el) => {
                  if (el) panels.current[i] = el;
                }}
              >
                <Comp />
              </div>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}
