"use client";

import { useCallback, useEffect, useRef } from "react";
import { useMediaQuery } from "@/lib/useMediaQuery";

interface BitEntry {
  el: HTMLElement;
  x: number;
  y: number;
  speed: number;
  drift: number;
  mouse: number;
}

type DepthElement = HTMLElement | SVGElement;

interface ParallaxApi {
  worldRef: React.RefObject<HTMLDivElement | null>;
  gridRef: React.RefObject<HTMLDivElement | null>;
  circuitRef: React.RefObject<SVGSVGElement | null>;
  floatRef: React.RefObject<HTMLDivElement | null>;
  busRef: React.RefObject<HTMLDivElement | null>;
  railRef: React.RefObject<HTMLDivElement | null>;
  profileRef: React.RefObject<HTMLDivElement | null>;
  measure: () => void;
  registerDepth: (el: DepthElement, depth: number) => void;
  registerBit: (el: HTMLElement, x: number, y: number, speed: number, drift: number, mouse: number) => void;
  setHeroVisible: (visible: boolean) => void;
}

const reducedQuery = "(prefers-reduced-motion: reduce)";

export function useParallax(): ParallaxApi {
  const worldRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const circuitRef = useRef<SVGSVGElement>(null);
  const floatRef = useRef<HTMLDivElement>(null);
  const busRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  const reduceMotion = useMediaQuery(reducedQuery);

  const frame = useRef<number>(0);
  const progressBars = useRef<HTMLElement[]>([]);
  const bits = useRef<BitEntry[]>([]);
  const m = useRef({ vw: 0, vh: 0, max: 1, railTop: 0, bus: 0 });
  const sy = useRef(0);
  const mx = useRef(0);
  const my = useRef(0);
  const tx = useRef(0);
  const ty = useRef(0);
  const heroVisibleRef = useRef(true);

  const registerDepth = useCallback((el: DepthElement, depth: number) => {
    el.style.setProperty("--d", `${depth}px`);
  }, []);

  const registerBit = useCallback(
    (el: HTMLElement, x: number, y: number, speed: number, drift: number, mouse: number) => {
      bits.current.push({ el, x, y, speed, drift, mouse });
    },
    []
  );

  const setHeroVisible = useCallback((visible: boolean) => {
    heroVisibleRef.current = visible;
  }, []);

  const requestRef = useRef<(() => void) | null>(null);

  const render = useCallback(() => {
    frame.current = 0;
    if (typeof window === "undefined") return;

    const still = reduceMotion;
    const target = window.scrollY;
    sy.current = still ? target : sy.current + (target - sy.current) * 0.12;
    mx.current = still ? 0 : mx.current + (tx.current - mx.current) * 0.08;
    my.current = still ? 0 : my.current + (ty.current - my.current) * 0.08;

    const p = Math.max(0, Math.min(1, target / m.current.max));
    progressBars.current.forEach((bar) => {
      bar.style.transform = `scaleX(${p})`;
    });

    const busFill = busRef.current?.querySelector("i");
    const busHead = busRef.current?.querySelector("b");
    if (busFill) {
      busFill.style.transform = `scaleY(${p})`;
    }
    if (busHead) {
      busHead.style.transform = `translateY(${p * m.current.bus}px)`;
    }

    const railEl = railRef.current;
    if (railEl) {
      const fill = still
        ? 1
        : Math.max(0, Math.min(1, (target + m.current.vh * 0.85 - m.current.railTop) / (m.current.vh * 0.5)));
      railEl.style.setProperty("--fill", fill.toFixed(3));
      railEl.querySelectorAll<HTMLElement>('[role="tab"]').forEach((stop, index) => {
        const lit = fill > 0 && fill >= index / 2 - 0.01;
        const value = String(lit);
        if (stop.dataset.lit !== value) stop.dataset.lit = value;
      });
    }

    if (still) {
      gridRef.current?.style.removeProperty("transform");
      circuitRef.current?.style.removeProperty("transform");
      if (profileRef.current) {
        profileRef.current.style.setProperty("--px", "0");
        profileRef.current.style.setProperty("--py", "0");
      }
      return;
    }

    const k = m.current.vw < 760 ? 0.5 : 1;
    const grid = gridRef.current;
    const circuit = circuitRef.current;
    if (grid) {
      grid.style.transform = `translate3d(${(sy.current * 0.03) % 64 + mx.current * 4}px,${-((sy.current * 0.08) % 64) + my.current * 4}px,0)`;
    }
    if (circuit) {
      circuit.style.transform = `translate3d(${Math.sin(sy.current / 700) * 30 * k - mx.current * 12}px,${Math.cos(sy.current / 900) * 24 * k - my.current * 12}px,0)`;
    }

    const H = m.current.vh + 80;
    bits.current.forEach((b) => {
      const y = (((b.y * H - sy.current * b.speed * k) % H) + H) % H - 40;
      const x = b.x * m.current.vw + Math.sin(sy.current * b.drift / 60 + b.y * 6) * 40 * k + mx.current * b.mouse;
      b.el.style.transform = `translate3d(${x}px,${y + my.current * b.mouse}px,0)`;
    });

    if (heroVisibleRef.current && profileRef.current) {
      profileRef.current.style.setProperty("--px", mx.current.toFixed(3));
      profileRef.current.style.setProperty("--py", my.current.toFixed(3));
    }

    if (Math.abs(target - sy.current) > 0.5 || Math.abs(tx.current - mx.current) > 0.002 || Math.abs(ty.current - my.current) > 0.002) {
      requestRef.current?.();
    }
  }, [reduceMotion, gridRef, circuitRef, profileRef, railRef, busRef]);

  const request = useCallback(() => {
    if (typeof document === "undefined" || document.hidden) return;
    if (frame.current) cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(render);
  }, [render]);

  useEffect(() => {
    requestRef.current = request;
  }, [request]);

  const measure = useCallback(() => {
    if (typeof window === "undefined") return;
    m.current.vw = window.innerWidth;
    m.current.vh = window.innerHeight;
    m.current.max = Math.max(1, document.documentElement.scrollHeight - m.current.vh);
    const rail = railRef.current;
    if (rail) {
      m.current.railTop = rail.getBoundingClientRect().top + window.scrollY;
    }
    const bus = busRef.current;
    m.current.bus = bus ? bus.offsetHeight : 0;
    requestRef.current?.();
  }, [railRef, busRef]);

  const onPointerMove = useCallback((e: PointerEvent) => {
    if (reduceMotion || e.pointerType === "touch" || !m.current.vw || !m.current.vh) return;
    tx.current = e.clientX / m.current.vw - 0.5;
    ty.current = e.clientY / m.current.vh - 0.5;
    requestRef.current?.();
  }, [reduceMotion]);

  const onPointerLeave = useCallback(() => {
    tx.current = 0;
    ty.current = 0;
    requestRef.current?.();
  }, []);

  useEffect(() => {
    measure();
    progressBars.current = Array.from(
      document.querySelectorAll<HTMLElement>(".about-scroll-progress")
    );
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", measure, { passive: true });
    window.addEventListener("load", measure);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave, { passive: true });
    const sizeWatch = new ResizeObserver(measure);
    sizeWatch.observe(document.body);

    const onVisibilityChange = () => {
      document.body.classList.toggle("paused", document.hidden);
      requestRef.current?.();
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      cancelAnimationFrame(frame.current);
      frame.current = 0;
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", measure);
      window.removeEventListener("load", measure);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      sizeWatch.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [measure, onPointerMove, onPointerLeave, request]);

  return {
    worldRef,
    gridRef,
    circuitRef,
    floatRef,
    busRef,
    railRef,
    profileRef,
    measure,
    registerDepth,
    registerBit,
    setHeroVisible,
  };
}
