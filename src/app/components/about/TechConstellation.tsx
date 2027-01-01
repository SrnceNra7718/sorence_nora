"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { TECH_NODES, TECH_GROUPS } from "@/lib/about";
import { useMediaQuery } from "@/lib/useMediaQuery";
import { useCertToolkit } from "./CertToolkitContext";
import Reveal from "@/app/components/effects/Reveal";
import styles from "./about.module.css";

interface NodeInfo {
  name: string;
  group: string;
  x: number;
  y: number;
  logo: string | null;
  text: string;
}

interface RegisterNode {
  (name: string, refs: { el: HTMLButtonElement; wire: SVGPathElement }): void;
}
interface RegisterGroup {
  (id: string, refs: { el: HTMLSpanElement; wire: SVGPathElement }): void;
}

interface TechConstellationContextValue {
  boardRef: React.RefObject<HTMLDivElement | null>;
  wiresRef: React.RefObject<SVGSVGElement | null>;
  detailRef: React.RefObject<HTMLDivElement | null>;
  compact: boolean;
  picked: { name: string; group: string; text: string } | null;
  setPicked: (n: { name: string; group: string; text: string } | null) => void;
  filter: string;
  setFilter: (v: string) => void;
  hovered: { name: string; group: string } | null;
  setHovered: (n: { name: string; group: string } | null) => void;
  registerNode: RegisterNode;
  registerGroup: RegisterGroup;
  drawWires: () => void;
}

const TechConstellationContext = React.createContext<TechConstellationContextValue | null>(null);

function GroupLabel({
  id,
  label,
  at,
  getWire,
}: {
  id: string;
  label: string;
  at: readonly [number, number];
  getWire: (id: string) => SVGPathElement | undefined;
}) {
  const { registerGroup, filter } = React.useContext(
    TechConstellationContext
  ) as TechConstellationContextValue;
  const elRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const wire = getWire(id);
    if (elRef.current && wire) registerGroup(id, { el: elRef.current, wire });
  }, [getWire, id, registerGroup]);

  const isDim = filter !== "all" && id !== filter;

  return (
    <span
      ref={elRef}
      className={`${styles.groupLabel}${isDim ? ` ${styles.dim}` : ""}`}
      style={{ left: `${at[0]}%`, top: `${at[1]}%` }}
    >
      {label.toUpperCase()}
    </span>
  );
}

function TechNode({
  node,
  getWire,
}: {
  node: NodeInfo;
  getWire: (name: string) => SVGPathElement | undefined;
}) {
  const {
    registerNode,
    picked,
    filter,
    setPicked,
    hovered,
    setHovered,
  } = React.useContext(TechConstellationContext) as TechConstellationContextValue;
  const elRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const wire = getWire(node.name);
    if (elRef.current && wire) {
      registerNode(node.name, { el: elRef.current, wire });
      const idx = TECH_NODES.findIndex((n) => n.name === node.name);
      elRef.current.style.setProperty("--delay", `${-(idx % 7) * 0.8}s`);
    }
  }, [getWire, node.name, registerNode]);

  const isPressed = picked?.name === node.name;
  const isDim = filter !== "all" && node.group !== filter;

  return (
    <button
      ref={elRef}
      type="button"
      className={`${styles.tech}${isDim ? ` ${styles.dim}` : ""}`}
      style={{
        left: `${node.x}%`,
        top: `${node.y}%`,
      }}
      aria-pressed={isPressed}
      disabled={isDim}
      onClick={() => setPicked(isPressed ? null : node)}
      onPointerEnter={() => setHovered({ name: node.name, group: node.group })}
      onPointerLeave={() => setHovered(picked ?? null)}
      onFocus={() => setHovered({ name: node.name, group: node.group })}
      onBlur={() => setHovered(picked ?? null)}
    >
      {node.logo ? (
        <img src={`/techLogos/${node.logo}.svg`} alt="" width="18" height="18" loading="lazy" />
      ) : (
        <i />
      )}
      <span>{node.name}</span>
      <span className={styles.srOnly}>{`${node.name}: ${node.text}`}</span>
    </button>
  );
}

export default function TechConstellation() {
  const boardRef = useRef<HTMLDivElement>(null);
  const wiresRef = useRef<SVGSVGElement>(null);
  const detailRef = useRef<HTMLDivElement>(null);
  const compact = useMediaQuery("(max-width: 900px)");

  const [picked, setPicked] = useState<{ name: string; group: string; text: string } | null>(null);
  const [hovered, setHovered] = useState<{ name: string; group: string } | null>(null);
  const pickedRef = useRef(picked);
  const { frontendFilter, setFrontendFilter } = useCertToolkit();

  useEffect(() => {
    pickedRef.current = picked;
  }, [picked]);

  const nodeRefs = useRef<Map<string, { el: HTMLButtonElement; wire: SVGPathElement }>>(new Map());
  const groupRefs = useRef<Map<string, { el: HTMLSpanElement; wire: SVGPathElement }>>(new Map());
  const nodeWires = useRef<Map<string, SVGPathElement>>(new Map());
  const groupWires = useRef<Map<string, SVGPathElement>>(new Map());

  const registerNode: RegisterNode = useCallback((name, refs) => {
    nodeRefs.current.set(name, refs);
  }, []);

  const registerGroup: RegisterGroup = useCallback((id, refs) => {
    groupRefs.current.set(id, refs);
  }, []);

  const getNodeWire = useCallback((name: string) => nodeWires.current.get(name), []);
  const getGroupWire = useCallback((id: string) => groupWires.current.get(id), []);

  const route = useCallback(
    (a: ReadonlyArray<number>, b: ReadonlyArray<number>, w: number, h: number) => {
      const [x1, y1, x2, y2] = [
        a[0] * (w / 100),
        a[1] * (h / 100),
        b[0] * (w / 100),
        b[1] * (h / 100),
      ];
      const c = Math.min(18, Math.abs(x2 - x1), Math.abs(y2 - y1));
      const dx = Math.sign(x2 - x1);
      const dy = Math.sign(y2 - y1);
      return `M${x1} ${y1}H${x2 - dx * c}L${x2} ${y1 + dy * c}V${y2}`;
    },
    []
  );

  const drawWires = useCallback(() => {
    const board = boardRef.current;
    const wires = wiresRef.current;
    if (!board || !wires) return;
    const w = board.clientWidth;
    const h = board.clientHeight;
    if (!w || !h) return;
    wires.setAttribute("viewBox", `0 0 ${w} ${h}`);
    groupRefs.current.forEach(({ wire }, id) => {
      const group = TECH_GROUPS.find((g) => g.id === id);
      if (group) wire.setAttribute("d", route([50, 50], group.at, w, h));
    });
    nodeRefs.current.forEach(({ wire }, name) => {
      const node = TECH_NODES.find((n) => n.name === name);
      const group = node ? TECH_GROUPS.find((g) => g.id === node.group) : null;
      if (node && group) wire.setAttribute("d", route(group.at, [node.x, node.y], w, h));
    });
  }, [route]);

  const setTechFilter = useCallback(
    (value: string) => {
      setFrontendFilter(value);
      const off = (group: string) => value !== "all" && group !== value;
      if (pickedRef.current && off(pickedRef.current.group)) {
        setPicked(null);
      }
      const targetNode = TECH_NODES.find(
        (node) => value === "all" || node.group === value
      );
      if (targetNode) {
        nodeRefs.current
          .get(targetNode.name)
          ?.el.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    },
    [setFrontendFilter]
  );

  useEffect(() => {
    drawWires();
    const boardWatch = new ResizeObserver(drawWires);
    if (boardRef.current) boardWatch.observe(boardRef.current);
    return () => boardWatch.disconnect();
  }, [drawWires]);

  // pointer lean toward cursor (rAF, refs only, no setState per frame)
  useEffect(() => {
    const board = boardRef.current;
    if (!board) return;
    let frame = 0;
    let pointer: PointerEvent | null = null;
    const onMove = (e: PointerEvent) => {
      if (compact) return;
      pointer = e;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (!pointer) return;
        const p = pointer;
        const r = board.getBoundingClientRect();
        nodeRefs.current.forEach(({ el }, name) => {
          const node = TECH_NODES.find((n) => n.name === name);
          if (!node || !el) return;
          const dx = p.clientX - r.left - (node.x * r.width) / 100;
          const dy = p.clientY - r.top - (node.y * r.height) / 100;
          const k = Math.max(0, 1 - Math.hypot(dx, dy) / 150) * 0.12;
          el.style.setProperty("--mx", `${dx * k}px`);
          el.style.setProperty("--my", `${dy * k}px`);
        });
      });
    };
    const onLeave = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      pointer = null;
      nodeRefs.current.forEach(({ el }) => {
        if (el) {
          el.style.removeProperty("--mx");
          el.style.removeProperty("--my");
        }
      });
    };
    board.addEventListener("pointermove", onMove, { passive: true });
    board.addEventListener("pointerleave", onLeave);
    return () => {
      board.removeEventListener("pointermove", onMove);
      board.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(frame);
    };
  }, [compact]);

  // Escape dismiss
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || !picked) return;
      const active = document.activeElement;
      const board = boardRef.current;
      if (board && board.contains(active as Element)) {
        setPicked(null);
        nodeRefs.current.get(picked.name)?.el?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [picked]);

  const ctx = {
    boardRef,
    wiresRef,
    detailRef,
    compact,
    picked,
    setPicked,
    filter: frontendFilter,
    setFilter: setTechFilter,
    hovered,
    setHovered,
    registerNode,
    registerGroup,
    drawWires,
  };

  const inlineDetailAfter = (() => {
    if (!compact || !picked) return null;
    const peers = TECH_NODES.filter((node) => node.group === picked.group);
    const position = peers.findIndex((node) => node.name === picked.name);
    if (position < 0) return null;
    return peers[Math.min(peers.length - 1, position + (position % 2 ? 0 : 1))]?.name ?? null;
  })();

  const techDetailPanel = (
    <aside
      className={`${styles.panel} ${styles.detail}${compact && picked ? ` ${styles.inlineDetail}` : ""}`}
      id="tech-detail"
      ref={detailRef}
      aria-live="polite"
    >
      {picked ? (
        <>
          <button
            type="button"
            className={styles.close}
            onClick={() => {
              nodeRefs.current.get(picked.name)?.el.focus();
              setPicked(null);
            }}
          >
            Close ✕
          </button>
          <p className={styles.key}>{TECH_GROUPS.find((g) => g.id === picked.group)?.label}</p>
          <h3>{picked.name}</h3>
          <p>{picked.text}</p>
        </>
      ) : (
        <>
          <p className={styles.key}>INSPECTOR</p>
          <p>Select a component to see its group and what it is for.</p>
        </>
      )}
    </aside>
  );

  return (
    <TechConstellationContext.Provider value={ctx}>
      <section id="toolkit" className={styles.section} aria-labelledby="toolkit-title">
        <header className={styles.head}>
          <Reveal>
            <p className={styles.eyebrow}>&lt;TOOLKIT/&gt; · 003</p>
          </Reveal>
          <Reveal>
            <h2 id="toolkit-title">Technologies I use to bring ideas to life.</h2>
          </Reveal>
          <Reveal>
            <p>Filter by group, or select a component to inspect it.</p>
          </Reveal>
        </header>
        <Reveal>
          <div className={styles.filters} role="group" aria-label="Filter technologies">
            <button type="button" aria-pressed={frontendFilter === "all"} onClick={() => setTechFilter("all")}>
              All
            </button>
            {TECH_GROUPS.map((g) => (
              <button
                key={g.id}
                type="button"
                aria-pressed={frontendFilter === g.id}
                onClick={() => setTechFilter(g.id)}
              >
                {g.label}
              </button>
            ))}
          </div>
        </Reveal>
        <Reveal className={styles.toolkit}>
          <div className={styles.board} id="board" ref={boardRef}>
            <svg className={styles.wires} ref={wiresRef} aria-hidden="true">
              {TECH_GROUPS.map((g) => {
                const isDim = frontendFilter !== "all" && frontendFilter !== g.id;
                const isHot = hovered?.group === g.id || picked?.group === g.id;
                return (
                  <path
                    key={`group-${g.id}`}
                    ref={(el) => {
                      if (el) groupWires.current.set(g.id, el);
                      else groupWires.current.delete(g.id);
                    }}
                    pathLength="1"
                    className={`${styles.wire}${isDim ? ` ${styles.dim}` : ""}${isHot ? ` ${styles.hot}` : ""}`}
                  />
                );
              })}
              {TECH_NODES.map((node) => {
                const isDim = frontendFilter !== "all" && frontendFilter !== node.group;
                const isHot = hovered?.name === node.name || picked?.name === node.name;
                return (
                  <path
                    key={`node-${node.name}`}
                    ref={(el) => {
                      if (el) nodeWires.current.set(node.name, el);
                      else nodeWires.current.delete(node.name);
                    }}
                    pathLength="1"
                    className={`${styles.wire}${isDim ? ` ${styles.dim}` : ""}${isHot ? ` ${styles.hot}` : ""}`}
                  />
                );
              })}
            </svg>
            <span className={styles.hub} aria-hidden="true">
              <img src="/sorence-nora-portfolio-logo.png" alt="" width="48" height="48" />
            </span>
            {TECH_GROUPS.map((group) => (
              <React.Fragment key={group.id}>
                <GroupLabel
                  id={group.id}
                  label={group.label}
                  at={group.at}
                  getWire={getGroupWire}
                />
                {TECH_NODES.filter((node) => node.group === group.id).map((node) => (
                  <React.Fragment key={node.name}>
                    <TechNode node={node} getWire={getNodeWire} />
                    {node.name === inlineDetailAfter ? techDetailPanel : null}
                  </React.Fragment>
                ))}
              </React.Fragment>
            ))}
          </div>
          {!compact || !picked ? techDetailPanel : null}
          <div className={styles.srOnly} aria-hidden="true">
            {TECH_NODES.map((n) => (
              <div key={n.name}>
                <span className={styles.key}>{n.group.toUpperCase()}</span>
                <span>{n.name}</span>
                <span>{n.text}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </section>
    </TechConstellationContext.Provider>
  );
}
