import { motion, AnimatePresence } from "framer-motion";
import { FaCheck } from "react-icons/fa";
import { useLang } from "../context/LanguageContext.jsx";
import { translations } from "../data/translations.js";
import Logo from "./Logo.jsx";

export default function LanguageModal() {
  const { needsChoice, choose, langs } = useLang();

  return (
    <AnimatePresence>
      {needsChoice && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] grid place-items-center bg-brand-ink/70 px-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: "spring", stiffness: 220, damping: 22 }}
            className="w-full max-w-lg overflow-hidden rounded-3xl border border-card bg-surface shadow-soft"
          >
            <div className="relative overflow-hidden bg-brand-gradient p-6 text-white">
              <motion.div
                aria-hidden
                className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-white/20 blur-2xl"
                animate={{ x: [0, 15, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              />
              <div className="relative">
                <Logo textClassName="!text-white [&>div:first-child>span]:!text-white [&>div:first-child>span:last-child]:!text-brand-greenLight" />
              </div>
            </div>

            <div className="p-7 sm:p-9">
              <h2 className="font-display text-2xl font-extrabold text-heading">
                {translations.en.langModal.title}
              </h2>
              <p className="mt-1 font-tamil text-base text-brand-blue">
                {translations.ta.langModal.title}
              </p>
              <p className="mt-3 text-sm text-body">
                {translations.en.langModal.subtitle}
                <br />
                <span className="font-tamil">{translations.ta.langModal.subtitle}</span>
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {Object.values(langs).map((l) => (
                  <motion.button
                    key={l.code}
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => choose(l.code)}
                    className="group flex items-center justify-between gap-3 rounded-2xl border-2 border-card bg-surface p-5 transition hover:border-brand-blue hover:shadow-soft"
                  >
                    <div className="text-left">
                      <div className="text-xs font-semibold uppercase tracking-wider text-muted">
                        {l.label}
                      </div>
                      <div className={`mt-1 font-display text-2xl font-extrabold text-heading ${l.code === "ta" ? "font-tamil" : ""}`}>
                        {l.native}
                      </div>
                    </div>
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-mist text-brand-blue transition group-hover:bg-brand-blue group-hover:text-white dark:bg-slate-800">
                      <FaCheck />
                    </span>
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
