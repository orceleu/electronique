export async function POST() {
  const domain = "https://circuitskill.com";

  const urls = [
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

  const urlList = urls.map((path) => `${domain}${path}`);

  const body = {
    host: "circuitskill.com",
    key: "a317cda679cc4361bf8969ac4922d82c",
    keyLocation: `${domain}/a317cda679cc4361bf8969ac4922d82c.txt`,
    urlList,
  };

  const res = await fetch("https://api.indexnow.org/IndexNow", {
    method: "POST",
    headers: {
      "Content-Type": "application/json; charset=utf-8",
    },
    body: JSON.stringify(body),
  });

  const data = await res.text();

  return Response.json({
    success: res.ok,
    status: res.status,
    response: data,
  });
}
