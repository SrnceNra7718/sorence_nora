"use client";

import React, { useEffect, useRef } from "react";
import ImageSlider from "@/app/components/effects/ImageSlider";
import { useParallaxContext } from "./ParallaxProvider";
import styles from "./about.module.css";

export default function ProfileRig() {
  const { profileRef, registerDepth } = useParallaxContext();
  const ref = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const profile = ref.current;
    const portrait = portraitRef.current;
    if (!profile || !portrait) return;
    profileRef.current = profile;

    profile.querySelectorAll<HTMLElement | SVGElement>("[data-depth]").forEach((el) => {
      const depth = Number(el.dataset.depth);
      if (Number.isFinite(depth)) {
        registerDepth(el, depth);
      }
    });

    return () => {
      profileRef.current = null;
    };
  }, [registerDepth, profileRef]);

  return (
    <div ref={ref} className={styles.profile} id="profile">
      <svg className={styles.rings} viewBox="0 0 500 500" aria-hidden="true">
        <g className={styles.depth} data-depth={6}>
          <circle className={styles.spin} cx="250" cy="250" r="236" strokeDasharray="2 7" />
          <path d="M14 250H62M438 250H486M250 14V62M250 438V486" />
        </g>
        <g className={styles.depth} data-depth={14}>
          <circle className={`${styles.spin} ${styles.spinReverse}`} cx="250" cy="250" r="208" strokeDasharray="180 40 30 40" />
        </g>
        <g className={styles.depth} data-depth={22}>
          <circle className={`${styles.spin} ${styles.spinFast}`} cx="250" cy="250" r="188" strokeDasharray="70 520" />
        </g>
        <g className={styles.depth} data-depth={10}>
          <path className={styles.signal} d="M40 92H96L140 136" />
          <path className={styles.signal} d="M462 132H410L372 170" />
          <path className={styles.signal} d="M52 420H104L146 378" />
          <circle className={styles.dot} cx="40" cy="92" r="4" />
          <circle className={styles.dot} cx="462" cy="132" r="4" />
          <circle className={styles.dot} cx="52" cy="420" r="4" />
        </g>
      </svg>

      <div ref={portraitRef} className={`${styles.portrait} ${styles.depth}`} data-depth={8}>
        <ImageSlider
          cartoonSrc="/sorence-nora-cartoon-avatar.png"
          photoSrc="/sorence-nora-profile-photo.png"
          cartoonAlt="Illustrated portrait of Sorence Nora"
          photoAlt="Profile photo of Sorence Nora, full-stack web developer in the Philippines"
          width={720}
          height={1080}
          objectFit="cover"
          className={styles.portraitSlider}
        />
        <span className={styles.scan} aria-hidden="true" />
      </div>

      <div className={styles.orbit} aria-hidden="true">
        <span>
          <img src="/techLogos/React.svg" alt="" width="34" height="34" />
        </span>
        <span>
          <img src="/techLogos/Typescript.svg" alt="" width="34" height="34" />
        </span>
        <span>
          <img src="/techLogos/Supabase.svg" alt="" width="34" height="34" />
        </span>
        <span>
          <img src="/techLogos/Nextjs.svg" alt="" width="34" height="34" />
        </span>
      </div>

      <span className={`${styles.tag} ${styles.tagA} ${styles.depth}`} data-depth={30}>
        UI / interface
      </span>
      <span className={`${styles.tag} ${styles.tagB} ${styles.depth}`} data-depth={42}>
        full-stack
      </span>
      <span className={`${styles.tag} ${styles.tagC} ${styles.depth}`} data-depth={24}>
        responsive
      </span>
    </div>
  );
}
