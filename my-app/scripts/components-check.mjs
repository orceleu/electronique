// Compares translated component pages with the English ones: node scripts/components-check.mjs [codes]
import fs from "node:fs";
const D = "app/content/components/";
const slugs = fs.readdirSync(D + "en");
const langs = process.argv.slice(2).length
  ? process.argv.slice(2)
  : fs.readdirSync(D).filter((l) => l !== "en" && !l.includes("."));
const all = (s, re) => (s.match(re) || []).map((x) => x.trim());
const shape = (s) => ({
  "heading levels": all(s, /^ {0,3}#{1,6}(?= )/gm).join(" "),
  images: all(s, /!\[[^\]]*\]\(([^)]*)\)/g).map((x) => x.replace(/^.*\]\(([^\s)]*).*$/s, "$1")).join(" "),
  links: all(s, /(?<!!)\[[^\]]*\]\([^)]*\)/g).map((x) => x.replace(/^.*\]\(([^\s)]*).*$/s, "$1")).join(" "),
  "table cells": all(s, /^\s*\|.*$/gm).map((r) => r.split("|").length).join(" "),
  "list items": all(s, /^\s*(?:[-*+]|\d+\.) /gm).length,
  "bold marks": all(s, /\*\*/g).length % 2,
  "code blocks": all(s, /```/g).length,
  "math marks": all(s, /\$/g).length,
});
let bad = 0;
const fail = (...m) => (bad++, console.log(...m));
for (const lang of langs)
  for (const slug of slugs) {
    const file = `${D}${lang}/${slug}`;
    if (!fs.existsSync(file)) {
      fail(lang, slug, "missing");
      continue;
    }
    const [en, tr] = [`${D}en/${slug}`, file].map((f) => fs.readFileSync(f, "utf8").replace(/\r/g, ""));
    const a = shape(en), b = shape(tr);
    for (const k in a) if (a[k] !== b[k]) fail(lang, slug, k, "\n  en:", a[k], "\n  tr:", b[k]);
    const head = /^title: (.+)\ndescription: (.+)\nimage: (.*)\n\n/.exec(tr);
    if (!head) { fail(lang, slug, "header"); continue; }
    if ([...head[1]].length > 65) fail(lang, slug, "title too long", [...head[1]].length);
    if ([...head[2]].length > 165) fail(lang, slug, "description too long", [...head[2]].length);
    if (head[3] !== /\nimage: (.*)\n/.exec(en)[1]) fail(lang, slug, "image changed");
    const ratio = tr.length / en.length;
    if (ratio < (lang.startsWith("zh") ? 0.3 : /^(ja|ko)/.test(lang) ? 0.35 : 0.7)) fail(lang, slug, "too short, text lost?", ratio.toFixed(2));
  }
console.log(bad ? `${bad} problems` : `OK: ${slugs.length} pages, ${langs.length} languages`);
process.exitCode = bad ? 1 : 0;
