import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaArrowRight, FaCheckCircle } from "react-icons/fa";
import PageWrapper from "../components/PageWrapper.jsx";
import PageHero from "../components/PageHero.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import { SERVICES, PACKAGE_KEYS } from "../data/site.js";
import { useT } from "../context/LanguageContext.jsx";
import Tilt3DCard from "../components/Tilt3DCard.jsx";

export default function Services() {
  const t = useT();
  return (
    <PageWrapper>
      <PageHero
        chip={t.servicesPage.hero.chip}
        title={t.servicesPage.hero.title}
        subtitle={t.servicesPage.hero.subtitle}
        breadcrumbs={[t.nav.services]}
      />

      <section className="section bg-surface">
        <div className="container-x">
          <div className="perspective-1400 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s, i) => (
              <motion.div
                key={s.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: (i % 3) * 0.08 }}
              >
                <Tilt3DCard className="group relative overflow-hidden rounded-3xl border border-card bg-surface p-7 shadow-[0_4px_24px_-12px_rgba(15,76,159,.18)] h-full">
                  <div
                    aria-hidden
                    className={`pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gradient-to-br ${s.color} opacity-20 blur-2xl transition-opacity duration-500 group-hover:opacity-40`}
                  />
                  <div className="relative" style={{ transform: "translateZ(50px)" }}>
                    <div className={`grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br ${s.color} text-white shadow-soft`}>
                      <s.icon className="text-xl" />
                    </div>
                    <h3 className="mt-5 font-display text-xl font-bold text-heading">{t.services.items[s.id].title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-body">{t.services.items[s.id].desc}</p>
                    <Link
                      to={s.id === "dressing" ? "/wound-care" : "/contact"}
                      className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue dark:text-brand-greenLight"
                    >
                      {s.id === "dressing" ? t.common.learnMore : t.common.enquire}
                      <FaArrowRight className="text-xs transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </Tilt3DCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-surface-2">
        <div className="container-x">
          <SectionTitle
            chip={t.servicesPage.packages.chip}
            title={t.servicesPage.packages.title}
            subtitle={t.servicesPage.packages.subtitle}
            center
          />
          <div className="grid gap-6 lg:grid-cols-3">
            {PACKAGE_KEYS.map((p, i) => {
              const pkg = t.servicesPage.packages.items[p.id];
              return (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -8 }}
                  className={`relative rounded-3xl border bg-surface p-8 shadow-soft ${
                    p.popular ? "border-brand-blue ring-2 ring-brand-blue/20" : "border-card"
                  }`}
                >
                  {p.popular && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand-gradient px-4 py-1 text-xs font-semibold text-white shadow-soft">
                      {t.servicesPage.packages.popular}
                    </span>
                  )}
                  {pkg.tag && (
                    <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-green">{pkg.tag}</div>
                  )}
                  <div className="mt-1 font-display text-2xl font-extrabold text-heading">{pkg.name}</div>
                  <div className="mt-3 flex items-end gap-1">
                    <div className="font-display text-4xl font-extrabold text-heading">{p.price}</div>
                    <div className="text-sm text-muted">{t.servicesPage.packages.period}</div>
                  </div>
                  <ul className="mt-6 space-y-3">
                    {pkg.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm text-body">
                        <FaCheckCircle className="mt-0.5 flex-shrink-0 text-brand-green" /> {f}
                      </li>
                    ))}
                  </ul>
                  <Link to="/contact" className={`mt-8 flex w-full justify-center ${p.popular ? "btn-primary" : "btn-ghost"}`}>
                    {t.common.getStarted} <FaArrowRight />
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
