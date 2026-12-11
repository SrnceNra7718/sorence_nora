"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";

type Group = "education" | "certs" | "work";
type Filter = "all" | Group;

type Tile = {
  id: string;
  group: Group;
  kicker: string;
  title: string;
  meta: string;
  wide?: boolean;
  back: React.ReactNode;
};

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "education", label: "Education" },
  { id: "certs", label: "Certifications" },
  { id: "work", label: "How I work" },
];

// Frontend Masters courses that belong to the "Master React and Next.js" learning path.
const PATH_COURSES = [
  "Complete Intro to React, v9",
  "Intermediate React, v6",
  "Next.js Fundamentals, v4",
  "React and TypeScript, v3",
  "Enterprise UI: Testing and Code Quality",
  "Enterprise UI: Microfrontends and Testing",
  "State Management at Scale",
  "React Performance, v2",
];

const PROCESS = [
  "Requirements",
  "Planning",
  "Development",
  "Launch",
  "Handover",
];

const backTitle =
  "font-mono text-[12px] uppercase tracking-[0.08em] text-accent";
const backText = "text-[14.5px] leading-[1.6] text-ink-1";

const tiles: Tile[] = [
  {
    id: "path",
    group: "certs",
    kicker: "Frontend Masters",
    title: "Master React and Next.js",
    meta: "Learning path · 2026",
    wide: true,
    back: (
      <>
        <p className={backTitle}>8 courses completed</p>
        <ul className="grid grid-cols-1 gap-x-[20px] gap-y-[6px] text-[13px] leading-[1.35] text-ink-0 sm:grid-cols-2">
          {PATH_COURSES.map((course) => (
            <li key={course} className="flex gap-[8px]">
              <span className="text-[#7CC29B]" aria-hidden="true">
                ✓
              </span>
              <span>{course}</span>
            </li>
          ))}
        </ul>
        <p className="font-mono text-[11.5px] text-ink-2">
          Learning Path Certificate
        </p>
      </>
    ),
  },
  {
    id: "java",
    group: "certs",
    kicker: "Oracle Academy",
    title: "Java Fundamentals",
    meta: "2023",
    back: (
      <>
        <p className={backTitle}>Java Fundamentals</p>
        <p className="font-display text-[1.15rem] font-semibold text-ink-0">
          Oracle Academy
        </p>
        <p className={backText}>Award of Course Completion</p>
      </>
    ),
  },
  {
    id: "associate",
    group: "education",
    kicker: "Education",
    title: "Associate in Computer Technology",
    meta: "2022 – 24",
    back: (
      <>
        <p className={backTitle}>2022 – 24</p>
        <p className="font-display text-[1.15rem] font-semibold text-ink-0">
          STI San Jose del Monte
        </p>
        <p className={backText}>3-year college program</p>
      </>
    ),
  },
  {
    id: "shs",
    group: "education",
    kicker: "Education",
    title: "IT in Mobile App and Web Development",
    meta: "2020 – 22",
    back: (
      <>
        <p className={backTitle}>2020 – 22</p>
        <p className="font-display text-[1.15rem] font-semibold text-ink-0">
          STI Fairview
        </p>
        <p className={backText}>Senior high school program, Grade 11–12</p>
      </>
    ),
  },
  {
    id: "focus",
    group: "work",
    kicker: "Right now",
    title: "What I'm focused on",
    meta: "Current focus",
    back: (
      <>
        <p className={backTitle}>Full-stack features</p>
        <p className={backText}>
          With React, Next.js and Supabase, and refining how I ship
          production-ready frontend work.
        </p>
      </>
    ),
  },
  {
    id: "process",
    group: "work",
    kicker: "Process",
    title: "How I work with clients",
    meta: "Start to handover",
    back: (
      <>
        <p className={backTitle}>Directly with you</p>
        <div className="flex flex-wrap items-center gap-y-[6px]">
          {PROCESS.map((step, i) => (
            <React.Fragment key={step}>
              {i > 0 && (
                <span
                  className="px-[6px] text-[12px] text-ink-2"
                  aria-hidden="true"
                >
                  →
                </span>
              )}
              <span className="rounded-[999px] border border-line-strong px-[10px] py-[4px] font-mono text-[11px] text-ink-1">
                {step}
              </span>
            </React.Fragment>
          ))}
        </div>
      </>
    ),
  },
  {
    id: "cta",
    group: "work",
    kicker: "Availability",
    title: "Open to new projects",
    meta: "Tell me about yours",
    back: (
      <>
        <p className={backText}>
          Tell me what you need and I&apos;ll reply with questions, a rough plan
          and next steps.
        </p>
        <Link
          href="/#contact"
          className="inline-flex w-fit items-center gap-[8px] rounded-[2px] border border-accent bg-accent px-[16px] py-[10px] font-mono text-[12.5px] font-medium text-accent-ink transition-colors hover:bg-[#60a5fa]"
        >
          Start a project <span aria-hidden="true">→</span>
        </Link>
      </>
    ),
  },
];

const chipBase =
  "rounded-[2px] border px-[14px] py-[8px] font-mono text-[12px] transition-colors";
const smallBtn =
  "rounded-[2px] border border-line-strong bg-bg-2 px-[12px] py-[6px] font-mono text-[11.5px] text-ink-1 transition-colors hover:border-accent hover:text-accent";

const tile =
  "rounded-[2px] border border-line bg-bg-1 transition-colors hover:border-line-strong";
const tileFeature =
  "rounded-[2px] border border-[rgba(59,130,246,0.38)] bg-[rgba(59,130,246,0.08)] transition-colors hover:border-[rgba(147,197,253,0.58)]";
const tileBack =
  "rounded-[2px] border border-[rgba(59,130,246,0.38)] bg-bg-1";

const CertificationsSummary = () => {
  const [flipped, setFlipped] = useState<Set<string>>(() => new Set());
  const [opened, setOpened] = useState<Set<string>>(() => new Set());
  const [filter, setFilter] = useState<Filter>("all");

  const frontRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const backRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const focusNext = useRef<{ id: string; face: "front" | "back" } | null>(null);

  // After a flip, move keyboard focus to the face that is now visible.
  useEffect(() => {
    const target = focusNext.current;
    if (!target) return;
    focusNext.current = null;
    const refs = target.face === "front" ? frontRefs : backRefs;
    refs.current[target.id]?.focus({ preventScroll: true });
  }, [flipped]);

  const setTile = (id: string, on: boolean, moveFocus = false) => {
    if (moveFocus) focusNext.current = { id, face: on ? "back" : "front" };
    setFlipped((prev) => {
      const next = new Set(prev);
      if (on) next.add(id);
      else next.delete(id);
      return next;
    });
    if (on) setOpened((prev) => (prev.has(id) ? prev : new Set(prev).add(id)));
  };

  const flipAll = () => {
    const anyClosed = flipped.size < tiles.length;
    const all = new Set(tiles.map((t) => t.id));
    setFlipped(anyClosed ? all : new Set());
    if (anyClosed) setOpened(all);
  };

  const allOpened = opened.size === tiles.length;

  return (
    <div className="mt-[10px]">
      <div className="reveal flex flex-wrap items-center gap-[10px]">
        {FILTERS.map((f) => {
          const active = filter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(f.id)}
              className={`${chipBase} ${
                active
                  ? "border-accent bg-[rgba(59,130,246,0.14)] text-accent"
                  : "border-line-strong bg-bg-1 text-ink-1 hover:border-accent hover:text-accent"
              }`}
            >
              {f.label}
            </button>
          );
        })}
        <span
          aria-live="polite"
          className="w-full font-mono text-[12px] text-ink-2 sm:ml-auto sm:w-auto"
        >
          {allOpened
            ? `All ${tiles.length} opened. Ready to talk?`
            : `Flip a tile · ${opened.size} of ${tiles.length} opened`}
        </span>
        <button type="button" onClick={flipAll} className={smallBtn}>
          {flipped.size < tiles.length ? "Flip all" : "Flip all back"}
        </button>
      </div>

      <div className="reveal reveal-d1 relative mt-[22px] grid auto-rows-[236px] grid-cols-1 gap-[clamp(16px,2.2vw,28px)] sm:grid-cols-2 lg:grid-cols-3">
        {tiles.map((t) => {
          const on = flipped.has(t.id);
          const dim = filter !== "all" && t.group !== filter;
          return (
            <article
              key={t.id}
              onKeyDown={(e) => {
                if (e.key === "Escape" && on) setTile(t.id, false, true);
              }}
              className={`relative transition-opacity duration-300 [perspective:1100px] ${
                t.wide ? "row-span-2 sm:col-span-2 sm:row-span-1" : ""
              } ${dim ? "opacity-30" : ""}`}
            >
              <div
                className={`absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(0.3,0.8,0.2,1)] [transform-style:preserve-3d] motion-reduce:transition-none ${
                  on
                    ? "[transform:rotateY(180deg)]"
                    : "hover:[transform:translateY(-4px)]"
                }`}
              >
                {/* front */}
                <button
                  type="button"
                  ref={(el) => {
                    frontRefs.current[t.id] = el;
                  }}
                  aria-expanded={on}
                  aria-hidden={on || undefined}
                  inert={on}
                  onClick={() => setTile(t.id, true, true)}
                  className={`absolute inset-0 flex flex-col justify-between p-[clamp(24px,3vw,36px)] text-left transition-colors [-webkit-backface-visibility:hidden] [backface-visibility:hidden] focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent ${
                    t.wide ? tileFeature : tile
                  }`}
                >
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-accent">
                    {t.kicker}
                  </span>
                  <span
                    className={`font-display font-semibold leading-[1.12] tracking-[-0.01em] text-ink-0 ${
                      t.wide
                        ? "max-w-[18ch] text-[clamp(1.5rem,2.6vw,2.1rem)]"
                        : "text-[clamp(1.1rem,1.7vw,1.35rem)]"
                    }`}
                  >
                    {t.title}
                  </span>
                  <span className="flex items-center justify-between gap-[12px] font-mono text-[12px] text-ink-2">
                    <span>{t.meta}</span>
                    <span
                      className="material-symbols-outlined block text-[18px] text-accent"
                      aria-hidden="true"
                    >
                      sync
                    </span>
                  </span>
                </button>

                {/* back */}
                <div
                  aria-hidden={!on || undefined}
                  inert={!on}
                  className={`absolute inset-0 flex flex-col gap-[10px] p-[clamp(24px,3vw,36px)] [-webkit-backface-visibility:hidden] [backface-visibility:hidden] [transform:rotateY(180deg)] ${tileBack}`}
                >
                  {t.back}
                  <button
                    type="button"
                    ref={(el) => {
                      backRefs.current[t.id] = el;
                    }}
                    onClick={() => setTile(t.id, false, true)}
                    className={`${smallBtn} mt-auto self-end`}
                  >
                    Flip back
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};

export default CertificationsSummary;
