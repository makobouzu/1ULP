import type { Metadata } from "next";
import Ulp2 from "@/components/Ulp2";

export const metadata: Metadata = { title: "1 ULP (v2)", alternates: { canonical: "/v2" } };

export default function Page() {
  return <Ulp2 />;
}
