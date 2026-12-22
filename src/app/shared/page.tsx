import type { Metadata } from "next";
import Ulp3 from "@/components/Ulp3";

export const metadata: Metadata = { title: "1 ULP (shared)", alternates: { canonical: "/shared" } };

export default function Page() {
  return <Ulp3 />;
}
