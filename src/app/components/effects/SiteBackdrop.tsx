"use client";

import React, { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { useParallaxContext } from "@/app/components/about/ParallaxProvider";
import styles from "./SiteBackdrop.module.css";

const ROUTES: string[][] = [
  ["M1440 130H1190L1130 190H900V250", "M1330 130V320L1270 380H1120"],
  ["M0 230H180L260 310H430", "M130 230V90L190 30H420"],
  ["M1440 470H1360L1290 540V710L1230 770H1060", "M1360 470V340"],
  ["M0 520H60L130 590V790L200 860H520"],
  ["M520 0V60L600 140H800L860 80V0"],
  ["M1440 800H1210L1130 720H950L890 780V900"],
  ["M0 760H260L340 840H600L660 900", "M1440 640H1180L1100 720H1040"],
];

const LABELS = [
  "x:014 y:220",
  "</>",
  "",
  "01 10",
  "{ }",
  "",
  "NODE_07",
  "=>",
  "",
  "SQL",
  "x:880 y:041",
  "",
  "TSX",
  "//",
];

const SECTION_IDS = ["identity", "journey", "toolkit", "learning", "mindset", "focus", "connect"];

export default function SiteBackdrop() {
  const {
    worldRef,
    gridRef,
    circuitRef,
    floatRef,
    busRef,
    registerBit,
  } = useParallaxContext();
  const groupsRef = useRef<SVGElement[]>([]);
  const pathname = usePathname();

  useEffect(() => {
    if (!circuitRef.current) return;
    const circuit = circuitRef.current;
    const world = worldRef.current;
    ROUTES.forEach((paths) => {
      const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
      g.classList.add(styles.group);
      paths.forEach((d, index) => {
        const wire = document.createElementNS("http://www.w3.org/2000/svg", "path");
        wire.setAttribute("class", styles.wire);
        wire.setAttribute("d", d);
        wire.setAttribute("pathLength", "1");
        g.appendChild(wire);
        const packet = document.createElementNS("http://www.w3.org/2000/svg", "path");
        packet.setAttribute("class", styles.packet);
        packet.setAttribute("d", d);
        packet.setAttribute("pathLength", "1");
        packet.style.animationDelay = `${-(groupsRef.current.length * 0.7 + index * 0.35)}s`;
        g.appendChild(packet);
        const wireEl = wire as SVGPathElement;
        const end = wireEl.getPointAtLength(wireEl.getTotalLength());
        const start = wireEl.getPointAtLength(0);
        const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
        rect.setAttribute("x", String(start.x - 8));
        rect.setAttribute("y", String(start.y - 6));
        rect.setAttribute("width", "16");
        rect.setAttribute("height", "12");
        rect.setAttribute("rx", "2");
        g.appendChild(rect);
        const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        circle.setAttribute("cx", String(end.x));
        circle.setAttribute("cy", String(end.y));
        circle.setAttribute("r", "4");
        g.appendChild(circle);
      });
      circuit.appendChild(g);
      groupsRef.current.push(g);
    });

    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("main section")
    );
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          if (entry.target.id === "work") return;
          const aboutIndex = SECTION_IDS.indexOf(entry.target.id);
          const sectionIndex = sections.indexOf(entry.target as HTMLElement);
          const index = aboutIndex >= 0 ? aboutIndex : sectionIndex;
          if (index < 0) return;
          const current = index % groupsRef.current.length;
          const previous = (current + groupsRef.current.length - 1) % groupsRef.current.length;
          groupsRef.current.forEach((g, n) => {
            g.classList.toggle(styles.on, n === current || n === previous);
          });
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.filter((section) => section.id !== "work").forEach((section) => {
      sectionObserver.observe(section);
    });

    const workSection = sections.find((section) => section.id === "work");
    const workObserver = new IntersectionObserver(
      ([entry]) => {
        const hidden = entry.isIntersecting;
        world?.classList.toggle(styles.suppressed, hidden);
      },
      { threshold: 0 }
    );
    if (workSection) workObserver.observe(workSection);

    return () => {
      sectionObserver.disconnect();
      workObserver.disconnect();
      world?.classList.remove(styles.suppressed);
      groupsRef.current.forEach((g) => g.remove());
      groupsRef.current = [];
    };
  }, [circuitRef, pathname, worldRef]);

  useEffect(() => {
    const labels: HTMLElement[] = [];
    LABELS.forEach((text, i) => {
      const el = document.createElement("span");
      el.className = text ? styles.bit : `${styles.bit} ${styles.bitSquare}`;
      el.textContent = text;
      const x = ((i * 37 + 7) % 96) / 100;
      const y = ((i * 53 + 11) % 100) / 100;
      const speed = 0.12 + (i % 5) * 0.09;
      const drift = (i % 2 ? 1 : -1) * (0.03 + (i % 3) * 0.025);
      const mouse = 6 + (i % 4) * 7;
      floatRef.current?.appendChild(el);
      registerBit(el, x, y, speed, drift, mouse);
      labels.push(el);
    });
    return () => {
      labels.forEach((el) => el.remove());
    };
  }, [floatRef, registerBit]);

  return (
    <>
      <div ref={worldRef} className={styles.world} aria-hidden="true">
        <div ref={gridRef} className={`${styles.layer} ${styles.layerGrid}`} aria-hidden="true" />
        <svg
          ref={circuitRef as React.RefObject<SVGSVGElement>}
          className={`${styles.layer} ${styles.layerCircuit}`}
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        />
        <div ref={floatRef} className={`${styles.layer} ${styles.layerFloat}`} aria-hidden="true" />
      </div>
      <div ref={busRef} className={styles.bus} aria-hidden="true">
        <i className={styles.busI} />
        <b className={styles.busB} />
      </div>
    </>
  );
}
