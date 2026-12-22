import { permanentRedirect } from "next/navigation";

// v2 is now the main piece at /
export default function Page() {
  permanentRedirect("/");
}
