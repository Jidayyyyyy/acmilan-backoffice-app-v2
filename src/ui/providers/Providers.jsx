"use client";

import React from "react";
import { Provider } from "react-redux";

import { createAppStore } from "@/ui/store/store";

export function Providers({ children }) {
  const storeRef = React.useRef(null);

  if (!storeRef.current) {
    storeRef.current = createAppStore();
  }

  return <Provider store={storeRef.current}>{children}</Provider>;
}

