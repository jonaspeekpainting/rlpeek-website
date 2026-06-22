/**
 * Local SEO metadata for high-intent service queries.
 * Leads with the service keyword; Park City geo signals help Google match local searches
 * even when users omit the city name.
 */

import { SITE_URL } from "@/lib/site";

export const LOCAL_CITY = "Park City";
export const LOCAL_REGION = "UT";

/** Paths that use absolute title tags (no layout template suffix). */
export const ABSOLUTE_TITLE_PATHS = new Set([
  "contact-us",
  "services/interior-services/painting",
  "services/exterior-services/painting",
  "service-areas/park-city-ut-painting",
]);

export const LOCAL_SERVICE_SEO = {
  paintingEstimate: {
    path: "contact-us",
    title: `Free Painting Estimate | ${LOCAL_CITY}, ${LOCAL_REGION} | RL Peek Painting`,
    description: `Request a free painting estimate in ${LOCAL_CITY}, ${LOCAL_REGION}. In-home visit, written quote same day. Interior & exterior painting. Call 435-649-0158.`,
    h1: "Free Painting Estimate",
    redirectFrom: "/painting-estimate",
  },
  interiorPainting: {
    path: "services/interior-services/painting",
    title: `Interior Painting | ${LOCAL_CITY}, ${LOCAL_REGION} | RL Peek Painting`,
    description: `Professional interior painting in ${LOCAL_CITY}, ${LOCAL_REGION}. Walls, ceilings, trim & more. Free estimates since 1987. Call 435-649-0158.`,
    h1: "Interior Painting",
    redirectFrom: "/interior-painting",
  },
  exteriorPainting: {
    path: "services/exterior-services/painting",
    title: `Exterior Painting | ${LOCAL_CITY}, ${LOCAL_REGION} | RL Peek Painting`,
    description: `Professional exterior painting in ${LOCAL_CITY}, ${LOCAL_REGION}. UV-resistant finishes for mountain homes. Free estimates. Call 435-649-0158.`,
    h1: "Exterior Painting",
    redirectFrom: "/exterior-painting",
  },
} as const;

/** AEO-optimized FAQs for the painting estimate / contact page. Answers are plain text for JSON-LD. */
export const CONTACT_ESTIMATE_FAQ = [
  {
    question: "How do I get a free painting estimate?",
    answer:
      "Call 435-649-0158 or submit the form on this page. We will schedule an in-home visit in Park City or the surrounding area, walk your project with you, and provide a written quote before we leave — usually the same day.",
  },
  {
    question: "Is the painting estimate free?",
    answer:
      "Yes. Every painting estimate from RL Peek Painting is free and no-obligation. There is no charge for the in-home visit or the written quote we prepare during your appointment.",
  },
  {
    question: "How long does a painting estimate visit take?",
    answer:
      "Plan for about one hour. We discuss your goals, walk the interior or exterior areas to be painted, note any prep work needed, and review your written estimate with you before we leave.",
  },
  {
    question: "What is included in a painting estimate?",
    answer:
      "Your estimate includes a detailed scope of work, surface preparation notes, product recommendations suited to Park City's mountain climate, and a clear price breakdown. You will know exactly what is included before you decide to move forward.",
  },
  {
    question: "How soon can I get a painting estimate?",
    answer:
      "Most estimate requests are scheduled within a few business days. During our busy exterior season from mid-April through early fall, we recommend requesting your estimate early so we can hold your preferred start window.",
  },
  {
    question: "Do you provide estimates for interior and exterior painting?",
    answer:
      "Yes. We provide free estimates for interior painting, exterior painting, or both. Whether you need a single room refreshed or a full exterior repaint, we will tailor the quote to your project.",
  },
] as const;

export function faqPageSchemaEntity(
  items: ReadonlyArray<{ question: string; answer: string }>,
  pageUrl: string
) {
  return {
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    mainEntity: items.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
}

/** Sitemap priority boosts for money pages. */
export const SITEMAP_PRIORITY: Record<string, number> = {
  "contact-us": 0.95,
  "services/interior-services/painting": 0.92,
  "services/exterior-services/painting": 0.92,
  "service-areas/park-city-ut-painting": 0.95,
};

export function seoTitleForPath(path: string, fallback: string): string | { absolute: string } {
  const match = Object.values(LOCAL_SERVICE_SEO).find((s) => s.path === path);
  if (match) return { absolute: match.title };
  if (ABSOLUTE_TITLE_PATHS.has(path)) return { absolute: fallback };
  return fallback;
}

export function seoDescriptionForPath(path: string, fallback: string): string {
  const match = Object.values(LOCAL_SERVICE_SEO).find((s) => s.path === path);
  return match?.description ?? fallback;
}
