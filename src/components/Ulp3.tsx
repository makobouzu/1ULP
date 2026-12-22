"use client";
import { useEffect } from "react";
import { boot } from "@/lib/ulp3";
import { MARKUP3 } from "./markup3";

// The shared version: seals of visitors who agreed to share, mapped in 3D by how alike they round.
export default function Ulp3() {
  useEffect(() => { boot(); }, []);
  return <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: MARKUP3 }} suppressHydrationWarning />;
}
