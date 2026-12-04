"use client";

import React from "react";
import { ParallaxProvider } from "@/app/components/about/ParallaxProvider";
import SiteBackdrop from "./SiteBackdrop";
import styles from "./SiteBackdrop.module.css";

export default function SiteBackground({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ParallaxProvider>
      <div className={styles.siteEffectsRoot}>
        <SiteBackdrop />
        {children}
      </div>
    </ParallaxProvider>
  );
}
