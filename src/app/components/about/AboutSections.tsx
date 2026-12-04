"use client";

import React, { useCallback, useState } from "react";
import { CertToolkitContext } from "./CertToolkitContext";
import { useParallaxContext } from "./ParallaxProvider";
import AboutSectionNav from "./AboutSectionNav";
import IdentityHero from "./IdentityHero";
import JourneyTimeline from "./JourneyTimeline";
import TechConstellation from "./TechConstellation";
import CertificateArchive from "./CertificateArchive";
import DevMindset from "./DevMindset";
import FocusDashboard from "./FocusDashboard";
import ConnectOutro from "./ConnectOutro";
import styles from "./about.module.css";

const SECTION_IDS = ["identity", "journey", "toolkit", "learning", "mindset", "focus", "connect"];

function SectionActivation() {
  const { setHeroVisible } = useParallaxContext();

  React.useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (section): section is HTMLElement => section !== null
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle(styles.isLive, entry.isIntersecting);
          if (entry.target.id === "identity") setHeroVisible(entry.isIntersecting);
        });
      },
      { threshold: 0 }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [setHeroVisible]);

  return null;
}

export default function AboutSections() {
  const [frontendFilter, setFrontendFilterState] = useState("all");

  const handleSetFrontendFilter = useCallback(
    (value: string) => {
      setFrontendFilterState(value);
      const toolkit = document.getElementById("toolkit");
      if (toolkit) toolkit.scrollIntoView({ behavior: "smooth", block: "start" });
    },
    []
  );

  const value = { frontendFilter, setFrontendFilter: handleSetFrontendFilter };

  return (
    <CertToolkitContext.Provider value={value}>
      <div className={styles.aboutRoot} data-about-page="">
        <SectionActivation />
        <AboutSectionNav />
        <IdentityHero />
        <JourneyTimeline />
        <TechConstellation />
        <CertificateArchive />
        <DevMindset />
        <FocusDashboard />
        <ConnectOutro />
      </div>
    </CertToolkitContext.Provider>
  );
}
