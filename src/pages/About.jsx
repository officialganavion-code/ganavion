import { motion } from "framer-motion";
import { FaLeaf, FaAward, FaUsers, FaHeartbeat, FaLightbulb, FaHandsHelping } from "react-icons/fa";
import PageWrapper from "../components/PageWrapper.jsx";
import PageHero from "../components/PageHero.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import Counter from "../components/Counter.jsx";
import { STATS, VALUE_KEYS } from "../data/site.js";
import { useT } from "../context/LanguageContext.jsx";
import Tilt3DCard from "../components/Tilt3DCard.jsx";

const VALUE_ICONS = {
  compassion: FaHeartbeat,
  excellence: FaAward,
  family: FaUsers,
  innovation: FaLightbulb,
  access: FaHandsHelping,
  wellbeing: FaLeaf,
};

export default function About() {
  const t = useT();
  return (
    <PageWrapper>
      <PageHero
        chip={t.about.hero.chip}
        title={t.about.hero.title}
        subtitle={t.about.hero.subtitle}
        breadcrumbs={[t.nav.about]}
      />

      <section className="section bg-surface">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
            <img src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=80" alt="" className="rounded-3xl shadow-soft" />
            <div className="absolute -bottom-6 -right-6 hidden rounded-2xl bg-brand-gradient p-6 text-white shadow-soft sm:block">
              <div className="font-display text-3xl font-extrabold"><Counter to={6} suffix="+" /></div>
              <div className="text-xs uppercase tracking-wider">{t.about.story.years}</div>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <span className="chip">{t.about.story.chip}</span>
            <h2 className="heading mt-3">{t.about.story.title}</h2>
            <p className="mt-5 text-body">{t.about.story.p1}</p>
            <p className="mt-3 text-body">{t.about.story.p2}</p>
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {STATS.map((s) => (
                <div key={s.key} className="rounded-2xl border border-card bg-surface-2 p-4 text-center">
                  <div className="font-display text-2xl font-extrabold text-brand-blue dark:text-brand-greenLight">
                    {typeof s.value === "number" ? <Counter to={s.value} suffix={s.suffix} /> : s.value + s.suffix}
                  </div>
                  <div className="mt-1 text-xs text-muted">{t.stats[s.key]}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section bg-surface-2">
        <div className="container-x">
          <SectionTitle chip={t.about.values.chip} title={t.about.values.title} center />
          <div className="perspective-1400 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {VALUE_KEYS.map((key, i) => {
              const Icon = VALUE_ICONS[key];
              return (
                <motion.div
                  key={key}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                >
                  <Tilt3DCard className="card h-full">
                    <div style={{ transform: "translateZ(40px)" }}>
                      <div className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-gradient text-white">
                        <Icon />
                      </div>
                      <h3 className="mt-5 font-display text-lg font-bold text-heading">{t.about.values.items[key].title}</h3>
                      <p className="mt-2 text-sm text-body">{t.about.values.items[key].desc}</p>
                    </div>
                  </Tilt3DCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section bg-surface">
        <div className="container-x">
          <SectionTitle chip={t.about.timeline.chip} title={t.about.timeline.title} center />
          <div className="relative mx-auto max-w-3xl">
            <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-brand-blue via-brand-green to-transparent sm:left-1/2" />
            {t.about.timeline.items.map((item, i) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`relative mb-10 flex items-start gap-6 sm:items-center ${i % 2 ? "sm:flex-row-reverse sm:text-right" : ""}`}
              >
                <div className="absolute left-4 z-10 grid h-8 w-8 -translate-x-1/2 place-items-center rounded-full bg-brand-blue text-xs font-bold text-white shadow-soft sm:left-1/2">
                  {i + 1}
                </div>
                <div className={`ml-12 sm:ml-0 sm:w-1/2 ${i % 2 ? "sm:pr-12" : "sm:pl-12"}`}>
                  <div className="rounded-2xl border border-card bg-surface p-5 shadow-soft">
                    <div className="text-xs font-semibold uppercase tracking-wider text-brand-green">{item.year}</div>
                    <h3 className="mt-1 font-display text-lg font-bold text-heading">{item.title}</h3>
                    <p className="mt-1 text-sm text-body">{item.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
