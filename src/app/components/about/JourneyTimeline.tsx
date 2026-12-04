"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { MILESTONES } from "@/lib/about";
import Reveal from "@/app/components/effects/Reveal";
import { useParallaxContext } from "./ParallaxProvider";
import styles from "./about.module.css";

export default function JourneyTimeline() {
  const { railRef, measure } = useParallaxContext();
  const ref = useRef<HTMLDivElement>(null);
  const milestones = MILESTONES;

  useEffect(() => {
    const rail = ref.current;
    if (!rail) return;
    railRef.current = rail;
    measure();
    return () => {
      if (railRef.current === rail) railRef.current = null;
    };
  }, [measure, railRef]);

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
      const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      const next =
        step !== undefined
          ? (i + step + milestones.length) % milestones.length
          : { Home: 0, End: milestones.length - 1 }[e.key as string];
      if (i < 0 || next === undefined) return;
      e.preventDefault();
      tabs.current[next].focus();
      select(next);
    },
    [milestones.length, select]
  );

  return (
    <section id="journey" className={styles.section} aria-labelledby="journey-title">
      <header className={styles.head}>
        <Reveal>
          <p className={styles.eyebrow}>&lt;JOURNEY/&gt; · 002</p>
        </Reveal>
        <Reveal>
          <h2 id="journey-title">Every line of code has a beginning.</h2>
        </Reveal>
        <Reveal>
          <p>Explore my development journey. Select a milestone.</p>
        </Reveal>
      </header>
      <Reveal className={styles.journey}>
        <div
          className={styles.rail}
          ref={ref}
          role="tablist"
          aria-label="Milestones"
          onKeyDown={handleKeydown}
        >
          <span className={styles.railLine} aria-hidden="true">
            <i />
          </span>
          {milestones.map((m, i) => {
            return (
              <button
                key={i}
                type="button"
                role="tab"
                className={styles.stop}
                data-lit="false"
                id={`t${i + 1}`}
                aria-controls={`p${i + 1}`}
                aria-selected={i === activeIndex}
                tabIndex={i === activeIndex ? 0 : -1}
                ref={(el) => {
                  if (el) tabs.current[i] = el;
                }}
                onClick={() => select(i)}
              >
                <span className={styles.node}>{String(i + 1).padStart(2, "0")}</span>
                <span className={styles.when}>{m.year}</span>
                <span className={styles.what}>{m.title}</span>
              </button>
            );
          })}
        </div>
        <div className={`${styles.panel} ${styles.journeyPanel}`}>
          {milestones.map((m, i) => (
            <div
              key={i}
              role="tabpanel"
              id={`p${i + 1}`}
              aria-labelledby={`t${i + 1}`}
              hidden={i !== activeIndex}
              ref={(el) => {
                if (el) panels.current[i] = el;
              }}
            >
              <p className={styles.key}>{m.key}</p>
              <h3>{m.title}</h3>
              <p>{m.subtitle}</p>
              <ul className={styles.chips}>
                {m.chips.map((chip, j) => (
                  <li key={j}>{chip}</li>
                ))}
              </ul>
              {m.link && (
                <a className={styles.textLink} href={m.link.href}>
                  {m.link.text}
                </a>
              )}
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
