import { createSlug, getAllSchematics } from "../lib/schematics";

const BASE_URL = "https://www.circuitskill.com";

export const revalidate = 3600;

function escapeXml(value: string): string {
  return value.replace(/[<>&'"]/g, (char) => {
    const entities: Record<string, string> = {
      "<": "&lt;",
      ">": "&gt;",
      "&": "&amp;",
      "'": "&apos;",
      '"': "&quot;",
    };

    return entities[char];
  });
}

export async function GET() {
  const schematics = await getAllSchematics();

  const urls = schematics
    .map((schematic: any) => {
      const pageUrl = `${BASE_URL}/circuits/${createSlug(schematic.name)}`;

      return `
      <url>
        <loc>${escapeXml(pageUrl)}</loc>
        <image:image>
          <image:loc>${escapeXml(schematic.imageUrl)}</image:loc>
          <image:title>${escapeXml(schematic.name)}</image:title>
          <image:caption>${escapeXml(schematic.desc)}</image:caption>
        </image:image>
      </url>
    `;
    })
    .join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
  <urlset
    xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
    xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
  >
    ${urls}
  </urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
