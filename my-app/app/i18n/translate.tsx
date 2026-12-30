import { Fragment, type ReactNode } from "react";

/** English text → translated text. */
export type Dict = Record<string, string>;
export type Vars = Record<string, string | number>;

/** Marks a text to translate later, for lists written outside a component. */
export const msg = (text: string) => text;

/** Missing translation: the English text is shown. */
export function translate(dict: Dict, text: string, vars?: Vars) {
  const out = dict[text] ?? text;
  return vars
    ? out.replace(/\{(\w+)\}/g, (all, name) => String(vars[name] ?? all))
    : out;
}

/**
 * Text with formatted parts: "Learn with <0>schematics</0>, <1/>".
 * `tags[0]` receives the translated content of <0>…</0>. Whole sentences stay
 * together, so each language can put its words in its own order.
 */
export function rich(
  text: string,
  tags: ((content: ReactNode) => ReactNode)[],
): ReactNode {
  return text.split(/(<\d+\/>|<\d+>[\s\S]*?<\/\d+>)/g).map((part, i) => {
    const m = /^<(\d+)(?:\/>|>([\s\S]*?)<\/\1>)$/.exec(part);
    return <Fragment key={i}>{m ? tags[+m[1]]?.(m[2] ?? null) : part}</Fragment>;
  });
}
