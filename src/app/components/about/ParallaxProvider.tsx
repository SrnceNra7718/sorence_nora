"use client";

import React, { createContext, useContext, useRef, useEffect } from "react";
import { useParallax } from "./useParallax";

const ParallaxContext = createContext<ReturnType<typeof useParallax> | null>(null);

export function ParallaxProvider({ children }: { children: React.ReactNode }) {
  const api = useParallax();
  return <ParallaxContext.Provider value={api}>{children}</ParallaxContext.Provider>;
}

export function useParallaxContext() {
  const api = useContext(ParallaxContext);
  if (!api) {
    throw new Error("useParallaxContext must be used within a ParallaxProvider");
  }
  return api;
}

export { ParallaxContext };
