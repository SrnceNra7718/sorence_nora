"use client";

import React, { useEffect, useState } from "react";
import styles from "./about.module.css";

const SECTIONS = [
  { id: "identity", label: "Identity" },
  { id: "journey", label: "Journey" },
  { id: "toolkit", label: "Toolkit" },
  { id: "learning", label: "Learning" },
  { id: "mindset", label: "Mindset" },
  { id: "focus", label: "Focus" },
  { id: "connect", label: "Connect" },
];

export default function AboutSectionNav() {
  const [active, setActive] = useState<string | null>("identity");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <nav aria-label="About sections" className={styles.sectionNav}>
      {SECTIONS.map(({ id, label }) => (
        <div key={id} className={styles.navItem}>
          <a
            href={`#${id}`}
            aria-label={label}
            aria-current={active === id ? "true" : "false"}
            className={styles.navDot}
          />
          <span className={styles.navLabel}>{label}</span>
        </div>
      ))}
    </nav>
  );
}
