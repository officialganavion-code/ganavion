import { createContext, useContext, useEffect, useState } from "react";
import { translations, LANGS } from "../data/translations.js";

const KEY = "ganavion-lang";

const LanguageContext = createContext({
  lang: "en",
  setLang: () => {},
  t: translations.en,
  needsChoice: false,
  choose: () => {},
});

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState("en");
  const [needsChoice, setNeedsChoice] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(KEY);
    if (saved && translations[saved]) {
      setLangState(saved);
    } else {
      setNeedsChoice(true);
    }
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("lang", lang);
  }, [lang]);

  const setLang = (l) => {
    if (!translations[l]) return;
    setLangState(l);
    localStorage.setItem(KEY, l);
  };

  const choose = (l) => {
    setLang(l);
    setNeedsChoice(false);
  };

  return (
    <LanguageContext.Provider
      value={{
        lang,
        setLang,
        t: translations[lang],
        needsChoice,
        choose,
        langs: LANGS,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export const useLang = () => useContext(LanguageContext);
export const useT = () => useContext(LanguageContext).t;
