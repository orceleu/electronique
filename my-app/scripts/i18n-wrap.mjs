// Wraps the English texts of components in t("…") so they can be translated.
// Usage: node scripts/i18n-wrap.mjs [--server] <files>. Read the diff afterwards.
import fs from "node:fs";
import ts from "typescript";

const server = process.argv.includes("--server");
const INLINE = new Set(["span", "strong", "b", "a", "Link", "u", "em", "i", "br", "code"]);
const ATTRS = new Set(["title", "alt", "placeholder", "aria-label", "label", "btn_text"]);
const PROPS = new Set(["title", "label", "text", "desc", "description", "problem", "problemTitle", "solution", "solutionTitle", "q", "a", "metier", "name"]);
// Units, symbols and formulas stay as they are.
const UNIT = /^\W*(?:[kKMGmuµnpdc]?(?:Hz|F|H|A|V|W|Ah|m|in|ft|s|B|Ω|ohm|VA|VAR|VAr|Wh|Farad)|mil|mils|oz|mm²|cm²|m²|V?rms|[VIRPLCQ](?:in|out|cc|max|min)|cos|Hz|awg|AWG)\W*$/u;
const letters = (s) => /\p{L}{2}/u.test(s) && !UNIT.test(s.trim());
const jsxTrim = (raw) => {
  const lines = raw.split(/\r?\n/);
  return lines
    .map((l, i) => {
      l = l.replace(/\t/g, " ");
      if (i > 0) l = l.replace(/^ +/, "");
      if (i < lines.length - 1) l = l.replace(/ +$/, "");
      return l;
    })
    .filter(Boolean)
    .join(" ");
};
const ENT = { "&apos;": "'", "&quot;": '"', "&amp;": "&", "&copy;": "©", "&nbsp;": " ", "&rarr;": "→" };
const decode = (s) => s.replace(/&\w+;/g, (e) => ENT[e] ?? e);
const q = (s) => JSON.stringify(s);

for (const file of process.argv.slice(2).filter((a) => !a.startsWith("--"))) {
  const code = fs.readFileSync(file, "utf8");
  const src = ts.createSourceFile(file, code, 99, true, 4);
  const edits = [];
  const comps = new Set();
  let usesRich = false, usesMsg = false;
  const put = (n, text) => edits.push([n.getStart ? n.getStart(src) : n.pos, n.end, text]);
  const component = (n) => {
    let found = null;
    for (let p = n.parent; p; p = p.parent)
      if (ts.isFunctionDeclaration(p) || ts.isArrowFunction(p) || ts.isFunctionExpression(p)) found = p;
    if (found && !ts.isBlock(found.body)) return null;
    if (found) comps.add(found);
    return found;
  };
  const tr = (n, text) => {
    if (component(n)) return `t(${q(text)})`;
    usesMsg = true;
    return `msg(${q(text)})`;
  };
  const tagName = (n) => (ts.isJsxElement(n) ? n.openingElement : n).tagName.getText(src);
  const simpleExpr = (e) => {
    let bad = false;
    (function v(x) { if (ts.isJsxElement(x) || ts.isJsxSelfClosingElement(x) || ts.isJsxFragment(x) || ts.isArrowFunction(x)) bad = true; ts.forEachChild(x, v); })(e);
    return !bad;
  };
  /** Turns children into one sentence, or null if the content is not a sentence. */
  function sentence(children, tags, vars) {
    let out = "";
    for (const c of children) {
      if (ts.isJsxText(c)) out += decode(jsxTrim(c.text));
      else if (ts.isJsxExpression(c)) {
        if (!c.expression) continue;
        if (ts.isStringLiteral(c.expression)) out += c.expression.text;
        else if (ts.isTemplateExpression(c.expression) || !simpleExpr(c.expression)) return null;
        else {
          const x = c.expression.getText(src);
          const name = /(\w+)\W*$/.exec(x)[1];
          vars.set(name, x);
          out += `{${name}}`;
        }
      } else if (ts.isJsxSelfClosingElement(c)) {
        const i = tags.length;
        tags.push(`() => ${c.getText(src)}`);
        out += `<${i}/>`;
      } else if (ts.isJsxElement(c) && INLINE.has(tagName(c))) {
        const i = tags.length;
        tags.push(null);
        if (c.children.some((k) => ts.isJsxElement(k))) return null;
        const inner = sentence(c.children, tags, vars);
        if (inner === null || tags.length > i + 1) return null;
        tags[i] = `(c) => ${c.openingElement.getText(src)}{c}</${tagName(c)}>`;
        out += `<${i}>${inner.trim()}</${i}>`;
      } else return null;
    }
    return out;
  }
  function visit(n) {
    if ((ts.isJsxElement(n) || ts.isJsxFragment(n)) && component(n)) {
      const kids = n.children;
      const text = kids.some((c) => ts.isJsxText(c) && letters(c.text));
      const mixed = kids.some((c) => (ts.isJsxElement(c) && INLINE.has(tagName(c))) || (ts.isJsxExpression(c) && c.expression && !ts.isStringLiteral(c.expression)));
      if (text && mixed) {
        const tags = [], vars = new Map();
        const s = sentence(kids, tags, vars);
        if (s !== null) {
          const v = vars.size ? `, { ${[...vars].map(([k, x]) => (k === x ? k : `${k}: ${x}`)).join(", ")} }` : "";
          const call = `t(${q(s.replace(/ +/g, " ").trim())}${v})`;
          if (tags.length) usesRich = true;
          edits.push([kids[0].pos, kids[kids.length - 1].end, tags.length ? `{rich(${call}, [\n${tags.join(",\n")},\n])}` : `{${call}}`]);
          if (ts.isJsxElement(n)) n.openingElement.attributes.properties.forEach(visit);
          return;
        }
        console.log("à la main:", file, src.getLineAndCharacterOfPosition(n.getStart(src)).line + 1);
      }
    }
    if (ts.isJsxText(n) && letters(n.text)) {
      const s = decode(jsxTrim(n.text));
      edits.push([n.pos, n.end, `${/^\s/.test(s) ? '{" "}' : ""}{${tr(n, s.trim())}}${/\s$/.test(s) ? '{" "}' : ""}`]);
    } else if (ts.isJsxAttribute(n) && ATTRS.has(n.name.getText(src)) && n.initializer) {
      const i = n.initializer;
      const lit = ts.isStringLiteral(i) ? i.text : i.expression && (ts.isStringLiteral(i.expression) || ts.isNoSubstitutionTemplateLiteral(i.expression)) ? i.expression.text : null;
      if (lit && letters(lit)) put(i, `{${tr(n, decode(lit).trim())}}`);
    } else if (ts.isPropertyAssignment(n) && PROPS.has(n.name.getText(src)) && (ts.isStringLiteral(n.initializer) || ts.isNoSubstitutionTemplateLiteral(n.initializer)) && letters(n.initializer.text)) {
      put(n.initializer, tr(n, n.initializer.text.trim()));
      return;
    }
    ts.forEachChild(n, visit);
  }
  visit(src);
  for (const f of comps) {
    if (!server) edits.push([f.body.getStart(src) + 1, f.body.getStart(src) + 1, "\n  const { t } = useI18n();"]);
    else console.log("t à fournir:", file, f.name?.text ?? "(anonyme)");
  }
  const imports = [];
  if (!server && comps.size) imports.push('import { useI18n } from "@/app/i18n/client";');
  const names = [usesMsg && "msg", usesRich && "rich"].filter(Boolean);
  if (names.length) imports.push(`import { ${names.join(", ")} } from "@/app/i18n/translate";`);
  const last = src.statements.filter(ts.isImportDeclaration)[0];
  if (imports.length) edits.push([last.getStart(src), last.getStart(src), imports.join("\n") + "\n"]);
  let out = code;
  for (const [a, b, text] of edits.sort((x, y) => y[0] - x[0] || y[1] - x[1])) out = out.slice(0, a) + text + out.slice(b);
  fs.writeFileSync(file, out);
}
