import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { gsap } from "gsap";
import {
  FaArrowRight,
  FaPhoneAlt,
  FaCheckCircle,
  FaQuoteLeft,
  FaShieldAlt,
  FaStar,
  FaCalendarCheck,
  FaUserCheck,
  FaHandHoldingHeart,
  FaHeartbeat,
  FaMousePointer,
  FaSyncAlt,
} from "react-icons/fa";
import PageWrapper from "../components/PageWrapper.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import Counter from "../components/Counter.jsx";
import Tilt3DCard from "../components/Tilt3DCard.jsx";
import Cube3D from "../components/Cube3D.jsx";
import ParticleField from "../components/ParticleField.jsx";
import RevealText from "../components/RevealText.jsx";
import MagneticButton from "../components/MagneticButton.jsx";
import {
  WHY_US,
  SERVICES,
  STATS,
  DOCTORS,
  TESTIMONIAL_KEYS,
  BLOG_KEYS,
  SPECIALTIES,
  BRAND,
  HERO_VIDEO,
  HERO_POSTER,
} from "../data/site.js";
import { useT } from "../context/LanguageContext.jsx";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};
const stagger = { show: { transition: { staggerChildren: 0.1 } } };

export default function Home() {
  const t = useT();
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(".hero-ring", {
        scale: 1.08,
        opacity: 0.5,
        repeat: -1,
        yoyo: true,
        duration: 2.4,
        stagger: 0.4,
        ease: "sine.inOut",
      });
      gsap.from(".hero-stat", {
        y: 20,
        opacity: 0,
        stagger: 0.12,
        delay: 1,
        duration: 0.8,
        ease: "power3.out",
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <PageWrapper>
      {/* HERO with video background */}
      <section ref={heroRef} className="relative overflow-hidden">
        {/* Video background */}
        <div className="absolute inset-0">
          <video
            className="h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            poster={HERO_POSTER}
          >
            <source src={HERO_VIDEO} type="video/mp4" />
          </video>
          {/* Lighter overlay so the video reads through, fades to clear on the right */}
          <div className="absolute inset-0 bg-gradient-to-r from-white/80 via-white/35 to-transparent dark:from-slate-950/85 dark:via-slate-950/40 dark:to-slate-950/5" />
          {/* Subtle vignette for bottom & top to anchor the navbar/marquee */}
          <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white/60 to-transparent dark:from-slate-950/60" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white/40 to-transparent dark:from-slate-950/40" />
          <div className="absolute inset-0 bg-hero-grid [background-size:24px_24px] opacity-25 dark:opacity-10" />
          {/* Floating medical-molecule particle field (canvas, ~0 KB) */}
          <ParticleField className="opacity-70 dark:opacity-90" density={60} />
        </div>

        <motion.div
          aria-hidden
          className="absolute -top-24 -left-20 h-72 w-72 rounded-full bg-brand-blue/20 blur-3xl"
          animate={{ y: [0, 30, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          aria-hidden
          className="absolute top-40 -right-16 h-80 w-80 rounded-full bg-brand-green/20 blur-3xl"
          animate={{ y: [0, -30, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />

        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="container-x relative grid items-center gap-12 py-20 lg:grid-cols-2 lg:py-28"
        >
          <div>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="chip"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-brand-green animate-pulse" />
              {t.hero.highlights}
            </motion.span>

            <h1 className="mt-6 font-display text-5xl font-extrabold leading-[1.05] text-heading text-shadow-hero sm:text-6xl lg:text-7xl">
              <span className="block"><RevealText text={t.hero.titleA} delay={0.15} /></span>
              <span className="block shimmer-text"><RevealText text={t.hero.titleB} delay={0.35} stagger={0.07} /></span>
              <span className="mt-3 block text-2xl font-semibold text-body text-shadow-soft sm:text-3xl">
                <RevealText text={t.hero.sub} delay={0.75} stagger={0.04} />
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-body text-shadow-soft sm:text-lg"
            >
              {t.hero.desc}{" "}
              <strong className="text-brand-blue dark:text-brand-greenLight">{t.hero.descBold}</strong>{" "}
              {t.hero.descRest}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65, duration: 0.6 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <MagneticButton>
                <Link to="/contact" className="btn-primary group relative overflow-hidden">
                  {/* Soft pulse ring — quiet, premium "breathing" effect */}
                  <span aria-hidden className="absolute inset-0 -z-10 rounded-full bg-brand-blue/40 blur-md animate-pulseRing" />
                  {/* Light sweep on hover */}
                  <span aria-hidden className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                  <span className="relative">{t.common.bookCaregiver}</span>
                  <FaArrowRight className="relative transition-transform group-hover:translate-x-1" />
                </Link>
              </MagneticButton>
              <MagneticButton strength={0.25}>
                <a href={`tel:${BRAND.phoneRaw}`} className="btn-ghost">
                  <FaPhoneAlt /> {BRAND.phone}
                </a>
              </MagneticButton>
            </motion.div>

            {/* Trust strip — avatars + rating + family count */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.6 }}
              className="mt-10 flex items-center gap-4"
            >
              <div className="flex -space-x-3">
                {[
                  "https://i.pravatar.cc/60?img=47",
                  "https://i.pravatar.cc/60?img=32",
                  "https://i.pravatar.cc/60?img=12",
                  "https://i.pravatar.cc/60?img=5",
                ].map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt=""
                    className="h-11 w-11 rounded-full border-2 border-white object-cover shadow-sm dark:border-slate-900"
                  />
                ))}
                <div className="grid h-11 w-11 place-items-center rounded-full border-2 border-white bg-brand-gradient text-xs font-bold text-white shadow-sm dark:border-slate-900">
                  +50
                </div>
              </div>
              <div>
                <div className="flex items-center gap-1 text-amber-400">
                  {Array.from({ length: 5 }).map((_, i) => <FaStar key={i} className="text-sm" />)}
                </div>
                <div className="mt-0.5 text-sm text-body">
                  <strong className="text-heading">9.4★</strong> {t.hero.ratingFrom} <strong className="text-heading">50+</strong> {t.hero.families}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Hero visual — interactive 3D cube with orbiting service icons.
              Mobile (<sm): smaller stage, smaller cube, orbits hidden.
              Desktop (sm+): full bento. */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="relative mx-auto aspect-square w-full max-w-[300px] sm:max-w-[420px] lg:max-w-[480px]"
          >
            {/* Halo */}
            <div aria-hidden className="absolute inset-8 -z-10 rounded-full bg-brand-gradient opacity-25 blur-3xl" />

            {/* Concentric dashed rings — hidden on small screens to declutter */}
            <motion.div
              aria-hidden
              animate={{ rotate: 360 }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 hidden rounded-full border border-dashed border-brand-blue/25 sm:block dark:border-white/15"
            />
            <motion.div
              aria-hidden
              animate={{ rotate: -360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="absolute inset-12 hidden rounded-full border border-dashed border-brand-green/30 sm:block dark:border-brand-greenLight/25"
            />

            {/* Orbiting icon dots — desktop only (would crowd mobile) */}
            <div className="absolute inset-0 hidden sm:block">
              {[FaShieldAlt, FaUserCheck, FaHeartbeat, FaCalendarCheck, FaHandHoldingHeart].map((Icon, i, arr) => {
                const angle = (i / arr.length) * 360;
                return (
                  <motion.div
                    key={i}
                    className="absolute left-1/2 top-1/2 h-12 w-12"
                    style={{ marginLeft: -24, marginTop: -24 }}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
                  >
                    <div
                      style={{
                        transform: `rotate(${angle}deg) translateX(180px) rotate(-${angle}deg)`,
                      }}
                      className="grid h-12 w-12 place-items-center rounded-2xl bg-white/80 text-brand-blue shadow-soft ring-1 ring-brand-blue/20 backdrop-blur-sm dark:bg-slate-900/70 dark:text-brand-greenLight dark:ring-white/10"
                    >
                      <Icon />
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Cube centerpiece — interactive. Smaller on mobile. */}
            <div className="absolute inset-0 grid place-items-center sm:hidden">
              <Cube3D size={150} interactive />
            </div>
            <div className="absolute inset-0 hidden place-items-center sm:grid">
              <Cube3D size={220} interactive />
            </div>

            {/* Animated hint pill — polished card with bouncing mouse + arrows */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.6 }}
              className="pointer-events-none absolute -bottom-4 left-1/2 z-10 -translate-x-1/2"
            >
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                className="relative inline-flex items-center gap-2.5 rounded-full bg-white/95 px-4 py-2 text-xs font-semibold text-brand-blue shadow-[0_10px_30px_-12px_rgba(15,76,159,.4)] ring-1 ring-brand-blue/15 backdrop-blur-md dark:bg-slate-900/95 dark:text-brand-greenLight dark:ring-white/15"
              >
                {/* Animated gradient ring outline */}
                <span
                  aria-hidden
                  className="absolute -inset-px rounded-full opacity-60"
                  style={{
                    background:
                      "conic-gradient(from 0deg, #0F4C9F, #22A06B, #0F4C9F)",
                    WebkitMask:
                      "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
                    WebkitMaskComposite: "xor",
                    maskComposite: "exclude",
                    padding: "1.5px",
                    animation: "shimmer 3s linear infinite",
                  }}
                />
                <motion.span
                  animate={{ rotate: [0, -12, 12, -12, 0] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                  className="relative grid h-5 w-5 place-items-center rounded-full bg-brand-blue/10 text-brand-blue dark:bg-brand-greenLight/15 dark:text-brand-greenLight"
                >
                  <FaMousePointer className="text-[10px]" />
                </motion.span>
                <span className="relative">Move mouse to spin</span>
                <motion.span
                  animate={{ rotate: 360 }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  className="relative text-brand-green dark:text-brand-greenLight"
                >
                  <FaSyncAlt className="text-[10px]" />
                </motion.span>
              </motion.div>
            </motion.div>

            {/* Floating live-activity pill (top-right of stage) */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.5 }}
              className="absolute right-0 top-2 inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-brand-ink shadow backdrop-blur dark:bg-slate-900/85 dark:text-white"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-70" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
              47 active now
            </motion.div>

            {/* Verified pill (top-left of stage) */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.5 }}
              className="absolute left-0 top-2 inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-brand-blue shadow backdrop-blur dark:bg-slate-900/85 dark:text-brand-greenLight"
            >
              <FaShieldAlt /> {t.hero.verifiedBadge}
            </motion.div>
          </motion.div>
        </motion.div>

        {/* marquee specialties */}
        <div className="relative border-y border-card bg-white/70 py-4 backdrop-blur dark:bg-slate-900/70">
          <div className="flex animate-marquee gap-12 whitespace-nowrap">
            {[...SPECIALTIES, ...SPECIALTIES].map((s, i) => (
              <div key={i} className="flex items-center gap-3 text-sm font-semibold uppercase tracking-wider text-muted">
                <FaHeartbeat className="text-brand-green" /> {s}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="section bg-surface">
        <div className="container-x">
          <div className="grid gap-6 rounded-3xl bg-brand-gradient p-10 text-white shadow-soft md:grid-cols-4">
            {STATS.map((s, i) => (
              <motion.div
                key={s.key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="text-center"
              >
                <div className="font-display text-4xl font-extrabold sm:text-5xl">
                  {typeof s.value === "number" ? <Counter to={s.value} suffix={s.suffix} /> : s.value + s.suffix}
                </div>
                <div className="mt-1 text-sm font-medium uppercase tracking-wider text-white/80">{t.stats[s.key]}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="section bg-surface-2">
        <div className="container-x">
          <SectionTitle chip={t.whyUs.chip} title={t.whyUs.title} subtitle={t.whyUs.subtitle} center />
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={stagger}
            className="perspective-1400 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {WHY_US.map((id, i) => (
              <motion.div key={id} variants={fadeUp}>
                <Tilt3DCard className="card group relative overflow-hidden h-full">
                  <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-brand-blue/5 transition-transform group-hover:scale-150" />
                  <div className="relative" style={{ transform: "translateZ(40px)" }}>
                    <div className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-blue text-white shadow-glow">
                      <FaCheckCircle />
                    </div>
                    <h3 className="mt-5 font-display text-xl font-bold text-heading">{t.whyUs.items[id].title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-body">{t.whyUs.items[id].desc}</p>
                    <div className="mt-5 inline-flex items-center text-xs font-semibold uppercase tracking-wider text-brand-blue dark:text-brand-greenLight">
                      0{i + 1} <span className="ml-2 h-px w-8 bg-brand-blue/30" />
                    </div>
                  </div>
                </Tilt3DCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section bg-surface">
        <div className="container-x">
          <SectionTitle chip={t.howItWorks.chip} title={t.howItWorks.title} subtitle={t.howItWorks.subtitle} center />
          <div className="relative grid gap-6 md:grid-cols-3">
            {/* Connecting line — desktop only */}
            <motion.div
              aria-hidden
              initial={{ scaleX: 0, originX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease: "easeOut", delay: 0.2 }}
              className="absolute left-[16.66%] right-[16.66%] top-12 hidden h-0.5 origin-left bg-gradient-to-r from-brand-blue via-brand-green to-brand-blue md:block"
            />
            {[
              { id: "book", Icon: FaCalendarCheck },
              { id: "match", Icon: FaUserCheck },
              { id: "care", Icon: FaHandHoldingHeart },
            ].map(({ id, Icon }, i) => (
              <motion.div
                key={id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                className="relative text-center"
              >
                {/* Step number bubble */}
                <div className="relative mx-auto h-24 w-24">
                  <div className="absolute inset-0 rounded-full bg-brand-gradient opacity-20 blur-xl" />
                  <motion.div
                    whileHover={{ scale: 1.08, rotate: 6 }}
                    className="relative grid h-24 w-24 place-items-center rounded-full bg-brand-gradient text-3xl text-white shadow-soft ring-8 ring-white dark:ring-slate-900"
                  >
                    <Icon />
                  </motion.div>
                  <div className="absolute -bottom-1 -right-1 grid h-8 w-8 place-items-center rounded-full bg-white text-xs font-extrabold text-brand-blue shadow-soft ring-2 ring-brand-blue dark:bg-slate-900 dark:text-brand-greenLight dark:ring-brand-greenLight">
                    0{i + 1}
                  </div>
                </div>
                <h3 className="mt-6 font-display text-xl font-bold text-heading">{t.howItWorks.steps[id].title}</h3>
                <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-body">{t.howItWorks.steps[id].desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section bg-surface-2">
        <div className="container-x">
          <SectionTitle chip={t.services.chip} title={t.services.title} subtitle={t.services.subtitle} center />
          <div className="perspective-1400 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s, i) => (
              <motion.div
                key={s.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: (i % 3) * 0.08 }}
              >
                <Tilt3DCard className="group relative overflow-hidden rounded-3xl border border-card bg-surface p-6 shadow-[0_4px_24px_-12px_rgba(15,76,159,.18)] h-full">
                  {/* Soft colored glow that bleeds in from top-right */}
                  <div
                    aria-hidden
                    className={`pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gradient-to-br ${s.color} opacity-20 blur-2xl transition-opacity duration-500 group-hover:opacity-40`}
                  />
                  <div className="relative" style={{ transform: "translateZ(50px)" }}>
                    <div className={`grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br ${s.color} text-white shadow-soft`}>
                      <s.icon className="text-xl" />
                    </div>
                    <h3 className="mt-5 font-display text-lg font-bold text-heading">{t.services.items[s.id].title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-body">{t.services.items[s.id].desc}</p>
                    <Link
                      to="/services"
                      className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue opacity-0 transition-all group-hover:opacity-100 dark:text-brand-greenLight"
                    >
                      {t.common.learnMore} <FaArrowRight className="text-xs" />
                    </Link>
                  </div>
                </Tilt3DCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PROMISE */}
      <section className="section bg-brand-ink text-white dark:bg-slate-950">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -inset-2 -z-10 rounded-3xl bg-brand-gradient opacity-40 blur-2xl" />
            <img
              src="https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?auto=format&fit=crop&w=900&q=80"
              alt=""
              className="rounded-3xl shadow-soft"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="chip !bg-white/10 !text-brand-greenLight !border-white/20">{t.promise.chip}</span>
            <h2 className="heading mt-4 text-white">{t.promise.title}</h2>
            <ul className="mt-6 space-y-4">
              {t.promise.items.map((p, i) => (
                <li key={i} className="flex items-start gap-3 text-slate-300">
                  <FaCheckCircle className="mt-1 flex-shrink-0 text-brand-greenLight" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/services" className="btn-green">
                {t.promise.cta1} <FaArrowRight />
              </Link>
              <Link to="/about" className="rounded-full border-2 border-white/20 px-6 py-3 font-semibold text-white transition hover:bg-white/10">
                {t.promise.cta2}
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* DOCTORS */}
      <section className="section bg-surface-2">
        <div className="container-x">
          <SectionTitle chip={t.doctorsSection.chip} title={t.doctorsSection.title} subtitle={t.doctorsSection.subtitle} center />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {DOCTORS.slice(0, 3).map((d, i) => (
              <motion.div
                key={d.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group overflow-hidden rounded-3xl border border-card bg-surface shadow-soft"
              >
                <div className="relative h-72 overflow-hidden">
                  <img src={d.img} alt={t.doctorsPage.doctors[d.id].name} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-ink/90 to-transparent p-5">
                    <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white backdrop-blur">{t.doctorsPage.doctors[d.id].role}</span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-display text-lg font-bold text-heading">{t.doctorsPage.doctors[d.id].name}</h3>
                  <p className="text-sm text-muted">{t.doctorsPage.doctors[d.id].role}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link to="/doctors" className="btn-ghost">
              {t.common.seeAll} <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section bg-surface">
        <div className="container-x">
          <SectionTitle chip={t.testimonials.chip} title={t.testimonials.title} center />
          <div className="grid gap-6 md:grid-cols-2">
            {TESTIMONIAL_KEYS.map((id, i) => (
              <motion.div
                key={id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="card relative"
              >
                <FaQuoteLeft className="absolute -top-3 left-6 grid h-10 w-10 place-items-center rounded-full bg-brand-blue p-2.5 text-white shadow-soft" />
                <p className="mt-3 text-base leading-relaxed text-body">"{t.testimonials.items[id].text}"</p>
                <div className="mt-5 flex items-center gap-3 border-t border-card pt-5">
                  <div className="grid h-10 w-10 place-items-center rounded-full bg-brand-mist font-bold text-brand-blue dark:bg-slate-800 dark:text-brand-greenLight">
                    {t.testimonials.items[id].name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-display font-bold text-heading">{t.testimonials.items[id].name}</div>
                    <div className="text-xs text-muted">{t.testimonials.items[id].place}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* BLOG TEASER */}
      <section className="section bg-surface-2">
        <div className="container-x">
          <SectionTitle chip={t.blogSection.chip} title={t.blogSection.title} subtitle={t.blogSection.subtitle} />
          <div className="grid gap-6 md:grid-cols-3">
            {BLOG_KEYS.slice(0, 3).map((b, i) => (
              <motion.article
                key={b.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group overflow-hidden rounded-3xl border border-card bg-surface shadow-soft"
              >
                <div className="relative h-48 overflow-hidden">
                  <img src={b.img} alt={t.blogSection.items[b.id].title} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-brand-blue backdrop-blur">{t.blogSection.items[b.id].tag}</span>
                </div>
                <div className="p-6">
                  <div className="text-xs uppercase tracking-wider text-muted">{b.date}</div>
                  <h3 className="mt-2 font-display text-lg font-bold text-heading group-hover:text-brand-blue dark:group-hover:text-brand-greenLight">{t.blogSection.items[b.id].title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-body line-clamp-2">{t.blogSection.items[b.id].excerpt}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-brand-gradient py-20 text-white">
        <motion.div aria-hidden className="absolute -left-20 top-0 h-72 w-72 rounded-full bg-white/10 blur-3xl" animate={{ x: [0, 40, 0] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }} />
        <motion.div aria-hidden className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-white/10 blur-3xl" animate={{ x: [0, -40, 0] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} />
        <div className="container-x relative grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="heading text-white">{t.cta.title}</h2>
            <p className="mt-4 max-w-2xl text-white/85">{t.cta.subtitle}</p>
          </div>
          <div className="flex flex-wrap items-center justify-end gap-3">
            <MagneticButton>
              <a href={`tel:${BRAND.phoneRaw}`} className="rounded-full bg-white px-6 py-3 font-semibold text-brand-blue shadow-soft transition hover:-translate-y-0.5">
                <FaPhoneAlt className="mr-2 inline" /> {BRAND.phone}
              </a>
            </MagneticButton>
            <MagneticButton>
              <Link to="/contact" className="rounded-full border-2 border-white px-6 py-3 font-semibold text-white transition hover:bg-white hover:text-brand-blue">
                {t.cta.bookOnline} <FaArrowRight className="ml-1 inline" />
              </Link>
            </MagneticButton>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
