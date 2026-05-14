import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useT } from "../context/LanguageContext.jsx";

export default function PageHero({ chip, title, subtitle, breadcrumbs = [] }) {
  const t = useT();
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 animated-bg" />
      <div className="absolute inset-0 bg-hero-grid [background-size:24px_24px] opacity-50 dark:opacity-30" />
      <motion.div aria-hidden className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-brand-blue/20 blur-3xl" animate={{ y: [0, 20, 0] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} />
      <motion.div aria-hidden className="absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-brand-green/20 blur-3xl" animate={{ y: [0, -20, 0] }} transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }} />
      <div className="container-x relative py-20 sm:py-24">
        {chip && (
          <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="chip">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-green" /> {chip}
          </motion.span>
        )}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mt-4 font-display text-4xl font-extrabold leading-tight text-heading sm:text-6xl"
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="mt-4 max-w-2xl text-base leading-relaxed text-body sm:text-lg"
          >
            {subtitle}
          </motion.p>
        )}
        {breadcrumbs.length > 0 && (
          <nav className="mt-6 flex items-center gap-2 text-sm">
            <Link to="/" className="text-muted hover:text-brand-blue">{t.nav.home}</Link>
            {breadcrumbs.map((b, i) => (
              <span key={i} className="flex items-center gap-2 text-muted">
                <span>/</span>
                <span className="text-brand-blue dark:text-brand-greenLight">{b}</span>
              </span>
            ))}
          </nav>
        )}
      </div>
    </section>
  );
}
