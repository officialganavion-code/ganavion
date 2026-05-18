import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaWeight,
  FaAppleAlt,
  FaDumbbell,
  FaSeedling,
  FaUtensils,
  FaHeartbeat,
  FaCheckCircle,
  FaArrowRight,
  FaPhoneAlt,
  FaPlus,
  FaMinus,
  FaSearch,
  FaClipboardCheck,
  FaRunning,
  FaSyncAlt,
  FaTrophy,
  FaStar,
} from "react-icons/fa";
import PageWrapper from "../components/PageWrapper.jsx";
import PageHero from "../components/PageHero.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import Tilt3DCard from "../components/Tilt3DCard.jsx";
import { BRAND } from "../data/site.js";
import { useT } from "../context/LanguageContext.jsx";

const PROGRAMS = [
  { id: "weight",    icon: FaWeight,     color: "from-rose-500 to-pink-600" },
  { id: "diabetic",  icon: FaAppleAlt,   color: "from-emerald-500 to-teal-600" },
  { id: "bodyComp",  icon: FaDumbbell,   color: "from-indigo-500 to-blue-600" },
  { id: "longevity", icon: FaSeedling,   color: "from-amber-500 to-orange-600" },
  { id: "nutrition", icon: FaUtensils,   color: "from-fuchsia-500 to-purple-600" },
  { id: "lifestyle", icon: FaHeartbeat,  color: "from-cyan-500 to-sky-600" },
];

const APPROACH = [
  { id: "assess",  Icon: FaSearch },
  { id: "plan",    Icon: FaClipboardCheck },
  { id: "move",    Icon: FaRunning },
  { id: "change",  Icon: FaSyncAlt },
  { id: "achieve", Icon: FaTrophy },
];

export default function Nutrition() {
  const t = useT();
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <PageWrapper>
      {/* HERO */}
      <PageHero
        chip={t.nutrition.hero.chip}
        title={t.nutrition.hero.titleA + " " + t.nutrition.hero.titleB}
        subtitle={t.nutrition.hero.sub}
        breadcrumbs={[t.nav.nutrition]}
      />

      {/* SPECIALIST */}
      <section className="section bg-surface">
        <div className="container-x grid items-center gap-12 lg:grid-cols-[1fr_1.2fr]">
          {/* Photo card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative mx-auto w-full max-w-sm"
          >
            <div aria-hidden className="absolute -inset-4 -z-10 rounded-[3rem] bg-brand-gradient opacity-25 blur-3xl" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-soft ring-1 ring-white/40 dark:ring-white/10">
              <img
                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=900&q=80"
                alt=""
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-ink/85 via-brand-ink/15 to-transparent" />
              <div className="absolute inset-x-5 bottom-5 rounded-2xl bg-white/15 p-4 text-white backdrop-blur-md ring-1 ring-white/20">
                <div className="text-[10px] font-semibold uppercase tracking-[0.25em] text-brand-greenLight">
                  {t.nutrition.specialist.badge}
                </div>
                <div className="mt-1 font-display text-lg font-bold leading-tight">{t.nutrition.specialist.name}</div>
                <div className="mt-1 flex items-center gap-1 text-xs text-white/85">
                  <FaStar className="text-amber-300" /><FaStar className="text-amber-300" /><FaStar className="text-amber-300" /><FaStar className="text-amber-300" /><FaStar className="text-amber-300" />
                  <span className="ml-1">5.0 · 250+ transformations</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="chip">{t.nutrition.specialist.chip}</span>
            <h2 className="heading mt-3">{t.nutrition.specialist.name}</h2>
            <p className="mt-2 font-display text-lg font-semibold text-brand-blue dark:text-brand-greenLight">
              {t.nutrition.specialist.role}
            </p>
            <p className="mt-5 text-body">{t.nutrition.specialist.about}</p>
            <p className="mt-3 text-body">{t.nutrition.specialist.about2}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact" className="btn-primary">
                {t.nutrition.hero.cta1} <FaArrowRight />
              </Link>
              <a href={`tel:${BRAND.phoneRaw}`} className="btn-ghost">
                <FaPhoneAlt /> {t.nutrition.hero.cta2}
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* PROGRAMS / SERVICES */}
      <section className="section bg-surface-2">
        <div className="container-x">
          <SectionTitle
            chip={t.nutrition.services.chip}
            title={t.nutrition.services.title}
            subtitle={t.nutrition.services.subtitle}
            center
          />
          <div className="perspective-1400 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PROGRAMS.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: (i % 3) * 0.08 }}
              >
                <Tilt3DCard className="group relative overflow-hidden rounded-3xl border border-card bg-surface p-7 shadow-[0_4px_24px_-12px_rgba(15,76,159,.18)] h-full">
                  <div
                    aria-hidden
                    className={`pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gradient-to-br ${p.color} opacity-20 blur-2xl transition-opacity duration-500 group-hover:opacity-40`}
                  />
                  <div className="relative" style={{ transform: "translateZ(50px)" }}>
                    <div className={`grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br ${p.color} text-white shadow-soft`}>
                      <p.icon className="text-xl" />
                    </div>
                    <h3 className="mt-5 font-display text-xl font-bold text-heading">{t.nutrition.services.items[p.id].title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-body">{t.nutrition.services.items[p.id].desc}</p>
                  </div>
                </Tilt3DCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TRANSFORMATION APPROACH */}
      <section className="section bg-surface">
        <div className="container-x">
          <SectionTitle
            chip={t.nutrition.approach.chip}
            title={t.nutrition.approach.title}
            subtitle={t.nutrition.approach.subtitle}
            center
          />
          <div className="relative grid gap-6 md:grid-cols-5">
            {/* connector line */}
            <motion.div
              aria-hidden
              initial={{ scaleX: 0, originX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.8, ease: "easeOut", delay: 0.2 }}
              className="absolute left-[10%] right-[10%] top-12 hidden h-0.5 origin-left bg-gradient-to-r from-brand-blue via-brand-green to-brand-blue md:block"
            />
            {APPROACH.map(({ id, Icon }, i) => (
              <motion.div
                key={id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.5 }}
                className="relative text-center"
              >
                <div className="relative mx-auto h-24 w-24">
                  <div className="absolute inset-0 rounded-full bg-brand-gradient opacity-20 blur-xl" />
                  <motion.div
                    whileHover={{ scale: 1.08, rotate: 8 }}
                    className="relative grid h-24 w-24 place-items-center rounded-full bg-brand-gradient text-3xl text-white shadow-soft ring-8 ring-white dark:ring-slate-900"
                  >
                    <Icon />
                  </motion.div>
                  <div className="absolute -bottom-1 -right-1 grid h-8 w-8 place-items-center rounded-full bg-white text-xs font-extrabold text-brand-blue shadow-soft ring-2 ring-brand-blue dark:bg-slate-900 dark:text-brand-greenLight dark:ring-brand-greenLight">
                    0{i + 1}
                  </div>
                </div>
                <h3 className="mt-5 font-display text-base font-extrabold tracking-wider text-heading">
                  {t.nutrition.approach.steps[id].title}
                </h3>
                <p className="mx-auto mt-2 max-w-[16ch] text-xs leading-relaxed text-body sm:text-sm sm:max-w-xs">
                  {t.nutrition.approach.steps[id].desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* DIABETIC-FRIENDLY NUTRITION */}
      <section className="section bg-surface-2">
        <div className="container-x">
          <SectionTitle
            chip={t.nutrition.diabetic.chip}
            title={t.nutrition.diabetic.title}
            subtitle={t.nutrition.diabetic.subtitle}
            center
          />

          <div className="grid gap-6 lg:grid-cols-2">
            {/* Healthy food choices */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-3xl border border-card bg-surface p-7 shadow-soft"
            >
              <div className="flex items-center gap-3">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-soft">
                  <FaAppleAlt />
                </div>
                <h3 className="font-display text-xl font-bold text-heading">{t.nutrition.diabetic.foodsHeading}</h3>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {t.nutrition.diabetic.foods.map((f, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300"
                  >
                    <FaCheckCircle className="text-xs" /> {f}
                  </motion.span>
                ))}
              </div>
            </motion.div>

            {/* Educational content */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-3xl border border-card bg-surface p-7 shadow-soft"
            >
              <div className="flex items-center gap-3">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-soft">
                  <FaSeedling />
                </div>
                <h3 className="font-display text-xl font-bold text-heading">{t.nutrition.diabetic.educationHeading}</h3>
              </div>
              <ul className="mt-6 space-y-3">
                {t.nutrition.diabetic.education.map((e, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.07 }}
                    className="flex items-start gap-3 rounded-2xl bg-brand-mist/60 p-3 transition hover:bg-brand-mist dark:bg-slate-800/60 dark:hover:bg-slate-800"
                  >
                    <div className="grid h-6 w-6 flex-shrink-0 place-items-center rounded-lg bg-brand-blue text-xs font-bold text-white">
                      {String(i + 1).padStart(2, "0")}
                    </div>
                    <span className="text-sm text-body">{e}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section bg-surface">
        <div className="container-x">
          <SectionTitle chip={t.nutrition.faq.chip} title={t.nutrition.faq.title} center />
          <div className="mx-auto max-w-3xl space-y-3">
            {t.nutrition.faq.items.map((item, i) => {
              const isOpen = openFaq === i;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  className={`overflow-hidden rounded-2xl border bg-surface shadow-soft transition-colors ${
                    isOpen ? "border-brand-blue/40" : "border-card"
                  }`}
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="font-display text-base font-bold text-heading sm:text-lg">{item.q}</span>
                    <span className={`grid h-9 w-9 flex-shrink-0 place-items-center rounded-full transition ${
                      isOpen ? "bg-brand-blue text-white rotate-180" : "bg-brand-mist text-brand-blue dark:bg-slate-800 dark:text-brand-greenLight"
                    }`}>
                      {isOpen ? <FaMinus className="text-xs" /> : <FaPlus className="text-xs" />}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-5 text-sm leading-relaxed text-body sm:text-base">{item.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section className="relative overflow-hidden bg-brand-ink py-24 text-white dark:bg-slate-950 sm:py-28">
        <motion.div
          aria-hidden
          className="absolute -left-20 top-1/4 h-72 w-72 rounded-full bg-brand-blue/30 blur-3xl"
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          aria-hidden
          className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-brand-green/25 blur-3xl"
          animate={{ scale: [1.15, 1, 1.15] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="container-x relative">
          <div className="mx-auto max-w-2xl text-center">
            <span className="chip !bg-white/10 !text-brand-greenLight !border-white/20">{t.nutrition.whyChoose.chip}</span>
            <h2 className="heading mt-4 text-white">{t.nutrition.whyChoose.title}</h2>
          </div>
          <div className="mx-auto mt-12 grid max-w-4xl gap-4 sm:grid-cols-2">
            {t.nutrition.whyChoose.items.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex items-start gap-4 rounded-2xl bg-white/5 p-5 ring-1 ring-white/10 backdrop-blur-sm"
              >
                <div className="grid h-10 w-10 flex-shrink-0 place-items-center rounded-full bg-brand-green text-white shadow-soft">
                  <FaCheckCircle />
                </div>
                <span className="font-display text-base font-semibold text-white">{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-brand-gradient py-20 text-white">
        <motion.div
          aria-hidden
          className="absolute -left-20 top-0 h-72 w-72 rounded-full bg-white/10 blur-3xl"
          animate={{ x: [0, 40, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          aria-hidden
          className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-white/10 blur-3xl"
          animate={{ x: [0, -40, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="container-x relative grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="heading text-white">{t.nutrition.cta.title}</h2>
            <p className="mt-4 max-w-2xl text-white/85">{t.nutrition.cta.desc}</p>
          </div>
          <div className="flex flex-wrap items-center justify-end gap-3">
            <a href={`tel:${BRAND.phoneRaw}`} className="rounded-full bg-white px-6 py-3 font-semibold text-brand-blue shadow-soft transition hover:-translate-y-0.5">
              <FaPhoneAlt className="mr-2 inline" /> {t.nutrition.cta.cta2}
            </a>
            <Link to="/contact" className="rounded-full border-2 border-white px-6 py-3 font-semibold text-white transition hover:bg-white hover:text-brand-blue">
              {t.nutrition.cta.cta1} <FaArrowRight className="ml-1 inline" />
            </Link>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
