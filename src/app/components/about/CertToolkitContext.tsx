"use client";

import React from "react";

interface CertToolkitContextValue {
  frontendFilter: string;
  setFrontendFilter: (value: string) => void;
}

const CertToolkitContext = React.createContext<CertToolkitContextValue>({
  frontendFilter: "all",
  setFrontendFilter: () => {},
});

export function useCertToolkit() {
  return React.useContext(CertToolkitContext);
}

export { CertToolkitContext };
