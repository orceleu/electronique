import type { MetadataRoute } from "next";
import { createSlug, getAllSchematics } from "./lib/schematics";

const BASE_URL = "https://www.circuitskill.com";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const today = new Date();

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
    "/calc/serie-parr-eq-capacitor",
    "/calc/voltage-divider",
    "/calc/resistivity",
    "/calc/transformerParr",
    "/calc/rcrltime-const",
    "/calc/resistance-serie-parr",
    "/calc/lcresonance",
    "/calc/drop-voltage",
    "/calc/led-resistor",
    "/calc/ne555-calculator",
    "/calc/impedance-rlc",
    "/calc/resistance-to-color",
    "/calc/resistor-code",
    "/calc/ohms-law",
    "/calc/power-factor",
    "/calc/inductor-conception",
    "/calc/inductor-serie-parr",
    "/calc/filter-calculator",
    "/calc/crossover",
    "/component/op-amp",
    "/component/resistance",
    "/component/capacitor",
    "/component/serie74hcxx",
    "/component/tda3886",
    "/component/lm386",
    "/component/tda2822",
    "/component/tl494",
    "/component/NE555",
    "/component/quartz",
    "/component/electret-micro",
    "/component/fuse",
    "/component/relay",
    "/component/ceramic-resonator",
    "/component/transformer",
    "/component/diac",
    "/component/hallSensor",
    "/component/regulator",
    "/component/optoCoupler",
    "/component/inductor",
    "/component/thyristor",
    "/component/diode",
    "/component/transistor",
    "/component/arduino",
    "/componentOpen",
    "/proCalc",
    "/formulaScreen",
    "/extra/learn-electronics",
    "/extra/master-electronics",
    "/extra/master-circuit-design",
  ];

  // Static pages
  const staticUrls: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: today,
    changeFrequency: route === "" ? "monthly" : "weekly",
    priority: route === "" ? 1 : 0.9,
  }));

  // Dynamic schematic pages from Firestore
  const schematics = await getAllSchematics();

  const schematicUrls: MetadataRoute.Sitemap = schematics.map(
    (schematic: any) => ({
      url: `${BASE_URL}/circuits/${createSlug(schematic.name)}`,
      lastModified: today,
      changeFrequency: "monthly",
      priority: 0.7,
    }),
  );

  return [...staticUrls, ...schematicUrls];
}
