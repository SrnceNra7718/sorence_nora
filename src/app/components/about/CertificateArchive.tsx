"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import {
  certificates,
  getCertificateGroups,
} from "@/lib/certificates";
import { useCertToolkit } from "./CertToolkitContext";
import { useMediaQuery } from "@/lib/useMediaQuery";
import Reveal from "@/app/components/effects/Reveal";
import type { PdfPreviewProps } from "../certificates/PdfPreview";
import styles from "./about.module.css";

const PdfPreview = dynamic<PdfPreviewProps>(() => import("../certificates/PdfPreview"), {
  ssr: false,
});

export default function CertificateArchive() {
  const { setFrontendFilter } = useCertToolkit();
  const narrow = useMediaQuery("(max-width: 1100px)");
  const groups = getCertificateGroups();
  const allCerts = groups.flatMap((g) => g.certificates);

  const years = Array.from(new Set(allCerts.map((c) => c.year))).sort((a, b) => Number(b) - Number(a));
  const issuers = Array.from(new Set(allCerts.map((c) => c.issuer)));

  const [filterValue, setFilterValue] = useState<string>("all");
  const [openCert, setOpenCert] = useState<typeof certificates[number] | null>(null);
  const [openCertLi, setOpenCertLi] = useState<HTMLElement | null>(null);

  const listRef = useRef<HTMLUListElement>(null);
  const detailRef = useRef<HTMLDivElement>(null);
  const archiveRef = useRef<HTMLDivElement>(null);

  const visibleCerts = () => {
    if (filterValue === "all") return allCerts;
    return allCerts.filter((c) => c.issuer === filterValue || c.year === filterValue);
  };

  const count = visibleCerts().length;

  const showCert = useCallback(
    (cert: typeof certificates[number] | null, li: HTMLElement | null) => {
      setOpenCert(cert);
      setOpenCertLi(cert ? li : null);
    },
    []
  );

  const placeCertDetail = useCallback(() => {
    const detail = detailRef.current;
    const archive = archiveRef.current;
    if (!detail || !archive) return;
    if (!narrow || !openCert || !openCertLi || !listRef.current) {
      archive.appendChild(detail);
      return;
    }
    const targetRow = openCertLi.offsetTop;
    const row = Array.from(listRef.current.children).filter(
      (li) => (li as HTMLElement).offsetTop === targetRow
    );
    const last = row[row.length - 1] as HTMLElement | undefined;
    last?.after(detail);
  }, [narrow, openCert, openCertLi, archiveRef, listRef]);

  useEffect(() => {
    placeCertDetail();
  }, [placeCertDetail, openCert, narrow]);

  const handleFilter = (value: string) => {
    setFilterValue(value);
    if (value !== "all") {
      showCert(null, null);
    }
  };

  const handleSeeInToolkit = () => {
    setFrontendFilter("frontend");
    const toolkit = document.getElementById("toolkit");
    if (toolkit) toolkit.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="learning" className={styles.section} aria-labelledby="learning-title">
      <header className={styles.head}>
        <Reveal>
          <p className={styles.eyebrow}>&lt;LEARNING/&gt; · 004</p>
        </Reveal>
        <Reveal>
          <h2 id="learning-title">Always learning. Always improving.</h2>
        </Reveal>
        <Reveal>
          <p>
            <strong className={styles.count}>{count}</strong> certificates shown. Select one to open its record.
          </p>
        </Reveal>
      </header>
      <Reveal>
        <div className={styles.filters} role="group" aria-label="Filter certificates">
          <button type="button" aria-pressed={filterValue === "all"} onClick={() => handleFilter("all")}>
            All
          </button>
          {years.map((y) => (
            <button key={y} type="button" aria-pressed={filterValue === y} onClick={() => handleFilter(y)}>
              {y}
            </button>
          ))}
          {issuers.map((issuer) => (
            <button key={issuer} type="button" aria-pressed={filterValue === issuer} onClick={() => handleFilter(issuer)}>
              {issuer}
            </button>
          ))}
        </div>
      </Reveal>
      <div className={styles.archive} ref={archiveRef}>
        <ul className={styles.certs} ref={listRef}>
          {visibleCerts().map((cert) => {
            const expanded = openCert?.slug === cert.slug;
            return (
              <li key={cert.id}>
                <button
                  type="button"
                  className={styles.cert}
                  aria-expanded={expanded}
                  aria-controls="cert-detail"
                  onClick={(e) => showCert(expanded ? null : cert, e.currentTarget.closest("li"))}
                >
                  <svg className={styles.badge} viewBox="0 0 42 46" aria-hidden="true">
                    <path d="M21 2l18 10v22L21 44 3 34V12z" />
                    <circle cx="21" cy="23" r="11" />
                    <path d="M16 23l4 4 7-8" />
                  </svg>
                  <div>
                    <b>{cert.title}</b>
                    <small>{cert.issuer} · {cert.year}</small>
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
        <aside
          className={`${styles.panel} ${styles.detail}${narrow && openCert ? ` ${styles.inlineDetail}` : ""}`}
          id="cert-detail"
          ref={detailRef}
          aria-live="polite"
        >
          {openCert ? (
            <>
              <button type="button" className={styles.close} onClick={() => showCert(null, null)}>
                Close ✕
              </button>
              <p className={styles.key}>{openCert.issuer}</p>
              <h3>{openCert.title}</h3>
              <PdfPreview certificate={openCert} />
              <dl className={styles.meta}>
                {openCert.issueDate && (
                  <>
                    <dt>Issued</dt>
                    <dd>{openCert.issueDate}</dd>
                  </>
                )}
                {openCert.courseType && (
                  <>
                    <dt>Type</dt>
                    <dd>{openCert.courseType}</dd>
                  </>
                )}
                {openCert.duration && (
                  <>
                    <dt>Length</dt>
                    <dd>{openCert.duration}</dd>
                  </>
                )}
                {openCert.instructor && (
                  <>
                    <dt>Instructor</dt>
                    <dd>{openCert.instructor}</dd>
                  </>
                )}
                {openCert.recipient && (
                  <>
                    <dt>Recipient</dt>
                    <dd>{openCert.recipient}</dd>
                  </>
                )}
              </dl>
              {openCert.description && (
                <p className={styles.certDescription}>{openCert.description}</p>
              )}
              {openCert.skills && openCert.skills.length > 0 && (
                <>
                  <p className={styles.key}>Skills</p>
                  <ul className={styles.chips}>
                    {openCert.skills.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                </>
              )}
              <div className={styles.linkMap}>
                <span>Certificate</span>
                <i />
                <span>
                  {openCert.learningPath ? "Frontend toolkit" : openCert.skills?.[0] ?? "Learning"}
                </span>
              </div>
              <Link href={`/about/certificates/${openCert.slug}`} className={styles.textLink}>
                View certificate ↗
              </Link>
              <a href={openCert.pdf} target="_blank" rel="noopener noreferrer" className={styles.textLink}>
                Open PDF ↗
              </a>
              {openCert.learningPath && (
                <button type="button" className={styles.textLink} onClick={handleSeeInToolkit}>
                  See in toolkit ↑
                </button>
              )}
            </>
          ) : (
            <>
              <p className={styles.key}>ARCHIVE</p>
              <p>Select a certificate to open its record.</p>
            </>
          )}
        </aside>
        <noscript>
          <p>
            <a className={styles.textLink} href="/about">
              View all certifications
            </a>
          </p>
        </noscript>
      </div>
    </section>
  );
}
