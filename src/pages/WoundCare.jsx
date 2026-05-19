import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaBandAid,
  FaSyringe,
  FaProcedures,
  FaCut,
  FaShoePrints,
  FaCompress,
  FaCalendarDay,
  FaCalendarWeek,
  FaCalendarAlt,
  FaShieldAlt,
  FaArrowRight,
  FaPhoneAlt,
  FaCheckCircle,
} from "react-icons/fa";
import PageWrapper from "../components/PageWrapper.jsx";
import PageHero from "../components/PageHero.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import Tilt3DCard from "../components/Tilt3DCard.jsx";
import MagneticButton from "../components/MagneticButton.jsx";
import { BRAND } from "../data/site.js";
import { useT } from "../context/LanguageContext.jsx";

const PROCEDURES = [
  { id: "diabetic",    icon: FaBandAid,    color: "from-rose-500 to-pink-600" },
  { id: "npwt",        icon: FaSyringe,    color: "from-indigo-500 to-blue-600" },
  { id: "postOp",      icon: FaProcedures, color: "from-cyan-500 to-sky-600" },
  { id: "suture",      icon: FaCut,        color: "from-amber-500 to-orange-600" },
  { id: "foam",        icon: FaShoePrints, color: "from-fuchsia-500 to-purple-600" },
  { id: "compression", icon: FaCompress,   color: "from-emerald-500 to-teal-600" },
];

const BASIC = [
  { id: "daily",     Icon: FaCalendarDay },
  { id: "weekly",    Icon: FaCalendarWeek },
  { id: "monthly",   Icon: FaCalendarAlt },
  { id: "sterility", Icon: FaShieldAlt },
];

export default function WoundCare() {
  const t = useT();
  return (
    <PageWrapper>
      <PageHero
        chip={t.woundCare.hero.chip}
        title={t.woundCare.hero.title}
        subtitle={t.woundCare.hero.subtitle}
        breadcrumbs={[t.nav.services, t.woundCare.hero.chip]}
      />

      {/* Advanced procedures grid */}
      <section className="section bg-surface">
        <div className="container-x">
          <SectionTitle
            chip={t.woundCare.procedures.chip}
            title={t.woundCare.procedures.title}
            subtitle={t.woundCare.procedures.subtitle}
            center
          />
          <div className="perspective-1400 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PROCEDURES.map((p, i) => (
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
                    <h3 className="mt-5 font-display text-xl font-bold text-heading">
                      {t.woundCare.procedures.items[p.id].title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-body">
                      {t.woundCare.procedures.items[p.id].desc}
                    </p>
                  </div>
                </Tilt3DCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Basic wound care frequencies */}
      <section className="section bg-surface-2">
        <div className="container-x">
          <SectionTitle
            chip={t.woundCare.basic.chip}
            title={t.woundCare.basic.title}
            subtitle={t.woundCare.basic.subtitle}
            center
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {BASIC.map(({ id, Icon }, i) => (
              <motion.div
                key={id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -6 }}
                className="group relative overflow-hidden rounded-3xl border border-card bg-surface p-7 text-center shadow-soft"
              >
                <div aria-hidden className="absolute -inset-px -z-10 rounded-[inherit] bg-brand-gradient opacity-0 blur transition-opacity duration-500 group-hover:opacity-25" />
                <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-brand-gradient text-white shadow-soft">
                  <Icon className="text-xl" />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-heading">
                  {t.woundCare.basic.items[id].title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-body">
                  {t.woundCare.basic.items[id].desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why our wound care strip */}
      <section className="section bg-surface">
        <div className="container-x">
          <div className="mx-auto max-w-4xl rounded-[2.5rem] border border-card bg-brand-gradient p-10 text-center text-white shadow-soft">
            <div className="grid gap-6 sm:grid-cols-3">
              {[
                "Sterile single-use kits",
                "Photographic progress shared with family",
                "Same-day deployment across Coimbatore",
              ].map((s, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-3 text-left"
                >
                  <FaCheckCircle className="mt-1 flex-shrink-0 text-brand-greenLight" />
                  <span className="font-semibold">{s}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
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
            <h2 className="heading text-white">{t.woundCare.cta.title}</h2>
            <p className="mt-4 max-w-2xl text-white/85">{t.woundCare.cta.subtitle}</p>
          </div>
          <div className="flex flex-wrap items-center justify-end gap-3">
            <MagneticButton>
              <a href={`tel:${BRAND.phoneRaw}`} className="rounded-full bg-white px-6 py-3 font-semibold text-brand-blue shadow-soft transition hover:-translate-y-0.5">
                <FaPhoneAlt className="mr-2 inline" /> {t.woundCare.cta.cta2}
              </a>
            </MagneticButton>
            <MagneticButton>
              <Link to="/contact" className="rounded-full border-2 border-white px-6 py-3 font-semibold text-white transition hover:bg-white hover:text-brand-blue">
                {t.woundCare.cta.cta1} <FaArrowRight className="ml-1 inline" />
              </Link>
            </MagneticButton>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
