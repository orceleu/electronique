// app/sitemap.ts
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const today = new Date().toISOString();
  const baseUrl = "https://circuitskills.app";

  const staticRoutes = [
    "",
    "/about",
    "/privacy",
    "/calculators",
    "/schematics",
    "/components",
    "/calc/resistance-serie-parr",
    "/calc/lcresonance",
    "/calc/drop-voltage",
    "/calc/led-resistor",
    "/calc/ne555-calculator",
    "/calc/impedance-rlc",
    "/calc/resistance-to-color",
    "/calc/resistor-code",
    "/calc/ohms-law",
    "/calc/ac-dc-power",
    "/calc/inductor-conception",
    "/calc/inductor-serie-parr",
    "/calc/led-resistor",
    "/calc/filter-calculator",
    "/calc/crossover",
    "/component/q",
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
  ];

  return staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: today,
    changeFrequency: route === "" ? "monthly" : "weekly",
    priority: route === "" ? 1 : 0.8,
  }));
}
