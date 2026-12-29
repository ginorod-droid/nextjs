import type { MetadataRoute } from "next";
import { programs } from "./broker-programs/shared";

const SITE = "https://www.acomacapitalpartners.com";

// Public pages only. /broker-portal is in the menu but no-index, and /fast50 is unlinked on purpose,
// so neither belongs here.
const PATHS = [
  "",
  "/commercial-loans",
  "/broker-programs",
  ...programs.map((p) => `/broker-programs/${p.slug}`),
  "/commercial-loan-questions",
  "/partners",
  "/buyer-questionnaire",
  "/privacy-policy",
  "/terms-of-use",
  "/financial-disclaimer",
  "/ai-disclosure",
  "/customer-care",
  "/fair-housing",
  "/accessibility",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.map((path) => ({ url: SITE + path }));
}
