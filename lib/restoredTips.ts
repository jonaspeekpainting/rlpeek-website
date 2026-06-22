import restoredTipsData from "@/content/restored-tips.json";
import type { PageItem } from "@/lib/pagesApi";

type RestoredTip = {
  slug: string;
  title: string;
  description: string;
  body: string;
};

const restoredTips = restoredTipsData as RestoredTip[];

export function getRestoredTipBySlug(slug: string): PageItem | null {
  const tip = restoredTips.find((t) => t.slug === slug);
  if (!tip) return null;
  return {
    page_id: `restored-${tip.slug}`,
    type: "tip",
    slug: tip.slug,
    title: tip.title,
    description: tip.description,
    body: tip.body,
    image_keys: [`images/blog/${tip.slug}.jpg`],
    created_at: "2024-01-15T00:00:00.000Z",
    updated_at: "2026-01-15T00:00:00.000Z",
  };
}

export function getAllRestoredTips(): PageItem[] {
  return restoredTips.map((tip) => getRestoredTipBySlug(tip.slug)!);
}
