import type { MetadataRoute } from "next";
import { alternates } from "./i18n/server";
import { languagesOf, localizedPath } from "./i18n/languages";
import { CALCULATOR_ROUTES, COMPONENT_ROUTES } from "./lib/item-routes";
import { createSlug, getAllSchematics } from "./lib/schematics";

const BASE_URL = "https://www.circuitskill.com";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = [
    "",
    "/about",
    "/privacy",
    "/calculators",
    "/schematics",
    "/courses",
    "/courses/videos",
    "/courses/common-collector-amplifier",
    "/courses/common-emitter-amplifier",
    "/courses/passive-low-pass-filter",
    "/components",
    ...new Set(Object.values(CALCULATOR_ROUTES)),
    ...new Set(Object.values(COMPONENT_ROUTES)),
    "/extra/learn-electronics",
    "/extra/master-electronics",
    "/extra/master-circuit-design",
  ];

  // Static pages. A translated page is listed once per language, each entry
  // naming all the others. No date: Google ignores dates that are not true.
  const staticUrls: MetadataRoute.Sitemap = staticRoutes.flatMap((route) => {
    const path = route || "/";
    const languages = languagesOf(path);
    if (!languages.length) return [{ url: BASE_URL + path }];
    return languages.map((l) => ({
      url: BASE_URL + localizedPath(path, l.code),
      alternates: { languages: alternates(path, l.code)?.languages },
    }));
  });

  // Dynamic schematic pages from Firestore
  const schematics = await getAllSchematics();

  const schematicUrls: MetadataRoute.Sitemap = schematics.map(
    (schematic: any) => ({
      url: `${BASE_URL}/circuits/${createSlug(schematic.name)}`,
    }),
  );

  return [...staticUrls, ...schematicUrls];
}
