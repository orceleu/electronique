"use client";

import { createContext, useCallback, useContext, useMemo } from "react";
import { DEFAULT_LANG, localizedPath } from "./languages";
import { translate, type Dict, type Vars } from "./translate";

const Context = createContext<{ lang: string; dict: Dict }>({
  lang: DEFAULT_LANG,
  dict: {},
});

export function I18nProvider({
  lang,
  dict,
  children,
}: {
  lang: string;
  dict: Dict;
  children: React.ReactNode;
}) {
  const value = useMemo(() => ({ lang, dict }), [lang, dict]);
  return <Context.Provider value={value}>{children}</Context.Provider>;
}

/** `t("English text")` and `href("/calculators")` for client components. */
export function useI18n() {
  const { lang, dict } = useContext(Context);
  const t = useCallback(
    (text: string, vars?: Vars) => translate(dict, text, vars),
    [dict],
  );
  const href = useCallback((path: string) => localizedPath(path, lang), [lang]);
  return { lang, t, href };
}
