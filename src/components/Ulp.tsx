"use client";
import { useEffect } from "react";
import { boot } from "@/lib/ulp";
import { MARKUP } from "./markup";

// Everything is computed on this device; nothing is stored on a server or sent.
export default function Ulp() {
  useEffect(() => { boot(); }, []);
  return <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: MARKUP }} suppressHydrationWarning />;
}
