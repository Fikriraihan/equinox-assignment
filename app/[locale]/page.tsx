import { redirect } from "@/i18n/navigation";

export default function HomePage() {
  redirect({ href: "/question-1", locale: "en" });
}
