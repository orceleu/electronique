import fs from "node:fs/promises";
import path from "node:path";
import { COMPONENT_ROUTES } from "./item-routes";
import { SITE, getI18n, pageMetadata } from "../i18n/server";

/** Pages written in app/content/components (op-amp has its own file). */
export const COMPONENT_SLUGS = Object.values(COMPONENT_ROUTES)
  .map((route) => route.replace("/component/", ""))
  .filter((slug) => slug !== "op-amp");

/** Reads app/content/components/<lang>/<slug>.md: three header lines, then the text. */
export async function readComponent(lang: string, slug: string) {
  const file = path.join(
    process.cwd(),
    "app/content/components",
    lang,
    `${slug}.md`,
  );
  const source = (await fs.readFile(file, "utf8")).replace(/\r/g, "");
  const [head, ...body] = source.split("\n\n");
  const field = (name: string) =>
    new RegExp(`^${name}: (.*)$`, "m").exec(head)?.[1] ?? "";
  return {
    title: field("title"),
    description: field("description"),
    image: field("image"),
    text: body.join("\n\n"),
  };
}

export async function componentMetadata(lang: string, slug: string) {
  const { title, description, image } = await readComponent(lang, slug);
  return pageMetadata(
    lang,
    `/component/${slug}`,
    title,
    description,
    image || undefined,
  );
}

export async function componentJsonLd(lang: string, slug: string) {
  const { t, href } = await getI18n(lang);
  const { title, description, image } = await readComponent(lang, slug);
  const url = SITE + href(`/component/${slug}`);
  return [
    {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: title,
      description,
      url,
      inLanguage: lang,
      ...(image && { image: SITE + image }),
      publisher: { "@type": "Organization", name: "CircuitSkill", url: SITE },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        [t("Home"), SITE + href("/")],
        [t("Components"), SITE + href("/components")],
        [title, url],
      ].map(([name, item], i) => ({
        "@type": "ListItem",
        position: i + 1,
        name,
        item,
      })),
    },
  ];
}
