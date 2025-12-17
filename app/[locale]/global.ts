import { formats } from "@/i18n/request";
import messages from "../../messages/en.json";

const locales = ["en", "id"] as const;

declare module "next-intl" {
  interface AppConfig {
    Locale: (typeof locales)[number];
    Messages: typeof messages;
    Formats: typeof formats;
  }
}
