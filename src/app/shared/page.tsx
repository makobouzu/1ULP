import { permanentRedirect } from "next/navigation";

// the shared version is now the main piece at /
export default function Page() {
  permanentRedirect("/");
}
