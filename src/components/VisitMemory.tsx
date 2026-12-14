"use client";

import { useEffect } from "react";
import { rememberVisit } from "@lib/visit";

/** Notes the first page and campaign tags of a visit, in memory only. */
export function VisitMemory() {
  useEffect(() => {
    rememberVisit();
  }, []);
  return null;
}
