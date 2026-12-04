"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { FOCUS_AREAS } from "@/lib/about";
import { useMediaQuery } from "@/lib/useMediaQuery";
import Reveal from "@/app/components/effects/Reveal";
import styles from "./about.module.css";

function formatFocusLog(index: number) {
  const item = FOCUS_AREAS[index];
  return `$ focus --show ${index + 1}\n\n> ${item.title}\n  status: ${item.status}\n\n  ${item.detail}`;
}

export default function FocusDashboard() {
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [current, setCurrent] = useState(0);
  const currentRef = useRef(0);
  const [paused, setPaused] = useState(false);
  const [holding, setHolding] = useState(false);
  const [focusVisible, setFocusVisible] = useState(false);
  const [announce, setAnnounce] = useState("");

  const sectionRef = useRef<HTMLElement | null>(null);
  const timer = useRef<number>(0);
  const typing = useRef<number>(0);
  const [term, setTerm] = useState(() => formatFocusLog(0));

  const showFocus = useCallback(
    (i: number, announceChange = false) => {
      const cur = FOCUS_AREAS[i];
      currentRef.current = i;
      setCurrent(i);
      if (announceChange) {
        setAnnounce(`${cur.title}. ${cur.status}. ${cur.detail}`);
      }
      clearInterval(typing.current);
      if (reduceMotion) {
        setTerm(`$ focus --show ${i + 1}\n\n> ${cur.title}\n  status: ${cur.status}\n\n  ${cur.detail}`);
        return;
      }
      let n = 0;
      const full = formatFocusLog(i);
      typing.current = window.setInterval(() => {
        setTerm(full.slice(0, (n += 2)));
        if (n >= full.length) clearInterval(typing.current);
      }, 24);
    },
    [reduceMotion]
  );

  const schedule = useCallback(() => {
    clearInterval(timer.current);
    if (paused || holding || !focusVisible || reduceMotion || document.hidden) return;
    timer.current = window.setInterval(() => {
      showFocus((currentRef.current + 1) % FOCUS_AREAS.length);
    }, 5000);
  }, [paused, holding, focusVisible, reduceMotion, showFocus]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(([entry]) => {
      setFocusVisible(entry.isIntersecting);
    });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    schedule();
    return () => clearInterval(timer.current);
  }, [schedule]);

  useEffect(() => {
    const onVisibilityChange = () => schedule();
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => document.removeEventListener("visibilitychange", onVisibilityChange);
  }, [schedule]);

  return (
    <section id="focus" ref={sectionRef} className={styles.section} aria-labelledby="focus-title">
      <header className={styles.head}>
        <Reveal>
          <p className={styles.eyebrow}>&lt;CURRENTLY BUILDING/&gt; · 006</p>
        </Reveal>
        <Reveal>
          <h2 id="focus-title">What I&apos;m exploring right now.</h2>
        </Reveal>
        <Reveal>
          <p>A snapshot of my focus areas, not a live activity feed.</p>
        </Reveal>
      </header>
      <Reveal className={styles.dash}>
        <div className={styles.modules}>
          {FOCUS_AREAS.map((item, i) => {
            const pressed = i === current;
            return (
              <button
                key={i}
                type="button"
                className={styles.module}
                aria-pressed={pressed}
                onClick={() => {
                  setPaused(true);
                  showFocus(i, true);
                }}
                onPointerEnter={() => setHolding(true)}
                onPointerLeave={() => setHolding(false)}
              >
                <span className={styles.key}>{item.status}</span>
                <b>{item.title}</b>
                <i />
              </button>
            );
          })}
        </div>
        <div className={styles.terminal}>
          <div className={styles.termBar}>
            <span>focus.log</span>
            <button type="button" aria-pressed={paused} onClick={() => setPaused(!paused)}>
              {paused ? "Resume rotation" : "Pause rotation"}
            </button>
          </div>
          <pre aria-hidden="true">{term}</pre>
          <p className={styles.srOnly} aria-live="polite">{announce}</p>
        </div>
      </Reveal>
    </section>
  );
}
