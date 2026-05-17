import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaStar, FaSearch, FaWhatsapp } from "react-icons/fa";
import PageWrapper from "../components/PageWrapper.jsx";
import PageHero from "../components/PageHero.jsx";
import { DOCTORS, BRAND } from "../data/site.js";
import { useT } from "../context/LanguageContext.jsx";

const FILTER_KEYS = ["all", "nursing", "physio", "wound", "ot", "admin"];

export default function Doctors() {
  const t = useT();
  const [active, setActive] = useState("all");
  const [q, setQ] = useState("");

  const filtered = DOCTORS.filter((d) => {
    const matchActive = active === "all" || d.category === active;
    const tr = t.doctorsPage.doctors[d.id];
    const matchQ = tr.name.toLowerCase().includes(q.toLowerCase()) || tr.role.toLowerCase().includes(q.toLowerCase());
    return matchActive && matchQ;
  });

  return (
    <PageWrapper>
      <PageHero
        chip={t.doctorsPage.hero.chip}
        title={t.doctorsPage.hero.title}
        subtitle={t.doctorsPage.hero.subtitle}
        breadcrumbs={[t.nav.team]}
      />

      <section className="section bg-surface">
        <div className="container-x">
          <div className="mb-10 flex flex-col items-center justify-between gap-4 lg:flex-row">
            <div className="flex flex-wrap gap-2">
              {FILTER_KEYS.map((key, i) => (
                <button
                  key={key}
                  onClick={() => setActive(key)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                    active === key
                      ? "bg-brand-blue text-white shadow-soft"
                      : "border border-soft bg-surface text-body hover:border-brand-blue hover:text-brand-blue"
                  }`}
                >
                  {t.doctorsPage.filters[i]}
                </button>
              ))}
            </div>
            <div className="relative w-full max-w-xs">
              <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder={t.doctorsPage.search}
                className="input-field pl-11"
              />
            </div>
          </div>

          <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence>
              {filtered.map((d, i) => (
                <motion.div
                  layout
                  key={d.id}
                  initial={{ opacity: 0, y: 20, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ y: -8 }}
                  className="group overflow-hidden rounded-3xl border border-card bg-surface shadow-soft"
                >
                  <div className="relative h-72 overflow-hidden">
                    <img src={d.img} alt={t.doctorsPage.doctors[d.id].name} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-ink/90 to-transparent p-5">
                      <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white backdrop-blur">{t.doctorsPage.doctors[d.id].role}</span>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between">
                      <h3 className="font-display text-lg font-bold text-heading">{t.doctorsPage.doctors[d.id].name}</h3>
                      <div className="flex items-center gap-1 text-sm text-amber-500">
                        <FaStar /> 4.9
                      </div>
                    </div>
                    <p className="mt-1 text-sm text-muted">{t.doctorsPage.doctors[d.id].role}</p>
                    <a
                      href={BRAND.socials.whatsapp}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-brand-mist py-2.5 text-sm font-semibold text-brand-blue transition hover:bg-brand-blue hover:text-white dark:bg-slate-800 dark:text-brand-greenLight"
                    >
                      <FaWhatsapp /> {t.common.bookConsult}
                    </a>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filtered.length === 0 && (
            <div className="rounded-3xl border border-dashed border-soft bg-surface-2 p-12 text-center text-muted">
              {t.doctorsPage.empty}
            </div>
          )}
        </div>
      </section>
    </PageWrapper>
  );
}
