import type { Metadata } from "next";
import Ulp2 from "@/components/Ulp2";

// The single-visitor version without the shared map, kept for reference.
export const metadata: Metadata = { title: "1 ULP (solo)", alternates: { canonical: "/solo" }, robots: { index: false } };

export default function Page() {
  return <Ulp2 />;
}
