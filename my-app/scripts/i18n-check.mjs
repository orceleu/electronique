// Checks every file of app/i18n/locales against the texts used in the code.
// Usage: node scripts/i18n-check.mjs          → fails if something is wrong
//        node scripts/i18n-check.mjs --list   → prints the English texts
//        node scripts/i18n-check.mjs --write  → first updates app/i18n/client-keys.json
import fs from "node:fs";
import path from "node:path";
import ts from "typescript";

const files = (d) =>
  fs.readdirSync(d, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? files(path.join(d, e.name)) : [path.join(d, e.name)],
  );
// Names that stay the same in every language.
const NAMES = new Set([
  "Featured on Findly.tools", "Listed on Turbo0", "Fazier badge", "CircuitSkill — Featured on LaunchBuck",
  "Verified on DANG!", "Circuitskills logo", "circuitskills logo", "CircuitSkill", "Circuitskill", "mastercard",
  "NE555", "TL494", "TDA2822", "LM386", "TDA3886", "Arduino",
  "dam", "hm", "Volts", "Amps", "Watts", "Tol", "Tol%", "Temp", "Henry (H)", "milliHenry (mH)", "microHenry (µH)", "nanoHenry (nH)", "(or {2} F)", "Formula: Fc = Flow-Fhigh", "(since ln(2) ≈ 0.693)",
  "fsw", "Iripple", "Zobel", "L-Pad", "mA", "LED", "Ueff", "Umax", "Vp", "Vs", "Np", "Ns", "PF", "Fc", "DC", "AC", "Ohm", "milliOhm", "kOhm", "MOhm", "milliHz",
  "+-0.25pF", "+-0.5pF", "Q (VAR)", "S (VA)", "Vin (V)", "Vout (V)", "100ppm/k", "pico", "nano", "micro", "milli", "Kilo", "Mega", "Giga",
  "Ohms (Ω)", "kOhms (kΩ)", "C1 (Tweeter):", "L1 (Woofer):", "L1 (Tweeter):", "C2 (Woofer):", "L2 (Woofer):", "Ex: 8", "Ex: 0.5", "Ex: 3",
]);
// Formulas too: no word in them.
const FORMULA = /^[A-Za-z]{1,5} ?= ?[^a-z]*(?:F(?:low|high|c)|in|out|[^a-z])*$/;
const keys = new Set();
// Texts each page needs in the browser: `base` everywhere, plus those of its calculator.
const client = { base: new Set(), calc: {} };
for (const f of files("app").filter((f) => /\.tsx?$/.test(f))) {
  const code = fs.readFileSync(f, "utf8");
  const slug = /[\\/]\(en\)[\\/]calc[\\/]([^\\/]+)[\\/]/.exec(f)?.[1];
  const serverOnly = code.includes("getI18n(");
  const src = ts.createSourceFile(f, code, 99, true, f.endsWith("x") ? 4 : 3);
  (function visit(n) {
    if (ts.isCallExpression(n) && ts.isIdentifier(n.expression) && /^(t|msg)$/.test(n.expression.text)) {
      const a = n.arguments[0];
      if (a && ts.isStringLiteralLike(a) && !NAMES.has(a.text) && !FORMULA.test(a.text)) {
        keys.add(a.text);
        if (slug) (client.calc[slug] ??= new Set()).add(a.text);
        else if (!serverOnly) client.base.add(a.text);
      }
    }
    ts.forEachChild(n, visit);
  })(src);
}
if (process.argv.includes("--list")) {
  console.log(JSON.stringify([...keys], null, 1));
  process.exit();
}

const marks = (s) => (s.match(/<\/?\d+\/?>|\{\w+\}/g) ?? []).sort().join(" ");
const languages = fs.readFileSync("app/i18n/languages.ts", "utf8");
const ready = [.../READY = \[([^\]]*)\]/.exec(languages)[1].matchAll(/"([^"]+)"/g)].map((m) => m[1]);
let errors = 0;
const error = (...m) => (errors++, console.error(...m));

const clientFile = "app/i18n/client-keys.json";
const clientJson = JSON.stringify(
  { base: [...client.base].sort(), calc: Object.fromEntries(Object.entries(client.calc).sort().map(([k, v]) => [k, [...v].sort()])) },
  null,
  1,
) + "\n";
if (process.argv.includes("--write")) fs.writeFileSync(clientFile, clientJson);
else if (!fs.existsSync(clientFile) || fs.readFileSync(clientFile, "utf8").replace(/\r/g, "") !== clientJson)
  error("client-keys.json is out of date: run with --write");

for (const lang of ready.filter((l) => l !== "en")) {
  const file = `app/i18n/locales/${lang}.json`;
  if (!fs.existsSync(file)) { error(lang, "file missing"); continue; }
  const dict = JSON.parse(fs.readFileSync(file, "utf8"));
  for (const k of keys) {
    if (!dict[k]?.trim()) error(lang, "missing:", k.slice(0, 90));
    else if (marks(k) !== marks(dict[k])) error(lang, "tags or variables differ:", k.slice(0, 90));
  }
  for (const k of Object.keys(dict)) if (!keys.has(k)) error(lang, "no longer used:", k.slice(0, 90));
}
// Titles and descriptions sent to Google.
const pairs = [...fs.readFileSync("app/lib/calc-pages.ts", "utf8").matchAll(/title: msg\(\s*("[^"]*"),?\s*\),\s*description: msg\(\s*("[^"]*")/g)].map((m) => ["calc", JSON.parse(m[1]), JSON.parse(m[2])]);
if (pairs.length !== 33) error("calc-pages.ts:", pairs.length, "titles read");
for (const f of files("app/views").filter((f) => f.endsWith("View.tsx"))) {
  const s = fs.readFileSync(f, "utf8");
  const pair = [...s.matchAll(/(?:pageMetadata\(\s*lang,\s*"[^"]*",\s*msg\(\s*("(?:[^"\\]|\\.)*"),?\s*\),\s*msg\(\s*("(?:[^"\\]|\\.)*"))|(?:SEO_TITLE = msg\(\s*("[^"]*")[\s\S]*?SEO_DESCRIPTION = msg\(\s*("[^"]*"))/g)][0];
  if (!pair) { error(f, "title and description not found"); continue; }
  pairs.push([f, ...[pair[1] ?? pair[3], pair[2] ?? pair[4]].map((x) => JSON.parse(x))]);
}
for (const [f, title, description] of pairs) {
  for (const lang of ready) {
    const d = lang === "en" ? {} : JSON.parse(fs.readFileSync(`app/i18n/locales/${lang}.json`, "utf8"));
    const [a, b] = [d[title] ?? title, d[description] ?? description];
    if ([...a].length > 65) error(lang, f, "title too long:", [...a].length);
    if ([...b].length > 165) error(lang, f, "description too long:", [...b].length);
  }
}
console.log(errors ? `${errors} problems` : `OK: ${keys.size} texts, ${ready.length} languages`);
process.exit(errors ? 1 : 0);
