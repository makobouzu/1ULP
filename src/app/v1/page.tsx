import type { Metadata } from "next";
import Ulp from "@/components/Ulp";

// The earlier sketch (exposure in %), kept for reference.
export const metadata: Metadata = { title: "1 ULP (v1)", alternates: { canonical: "/v1" }, robots: { index: false } };

export default function Page() {
  return <Ulp />;
}
