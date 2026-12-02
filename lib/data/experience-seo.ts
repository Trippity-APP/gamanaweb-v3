import { EXPERIENCE_SEO_GENERATED } from "@/lib/data/experience-seo.generated";

export type ExperienceSeo = { title: string; description: string };

/** Hand-written / sheet-derived meta tags for experience detail pages, keyed by slug. */
export const EXPERIENCE_SEO: Record<string, ExperienceSeo> = EXPERIENCE_SEO_GENERATED;
