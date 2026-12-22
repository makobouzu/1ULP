"use client";
import { useEffect } from "react";
import { boot } from "@/lib/ulp2";
import { MARKUP2 } from "./markup2";

// The second sketch of 1 ULP: the verdict as a threshold, crossed by one unit in the last place.
export default function Ulp2() {
  useEffect(() => { boot(); }, []);
  return <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: MARKUP2 }} suppressHydrationWarning />;
}
