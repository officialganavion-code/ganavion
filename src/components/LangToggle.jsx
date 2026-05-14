import { useLang } from "../context/LanguageContext.jsx";

export default function LangToggle({ className = "" }) {
  const { lang, setLang, langs } = useLang();
  return (
    <div className={`inline-flex items-center gap-1 rounded-full border border-soft p-1 ${className}`}>
      {Object.values(langs).map((l) => (
        <button
          key={l.code}
          onClick={() => setLang(l.code)}
          className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
            lang === l.code
              ? "bg-brand-blue text-white shadow-soft"
              : "text-slate-500 hover:text-brand-blue dark:text-slate-400"
          }`}
        >
          {l.code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
