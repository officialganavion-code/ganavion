import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FaPhoneAlt, FaBars, FaTimes, FaWhatsapp } from "react-icons/fa";
import Logo from "./Logo.jsx";
import ThemeToggle from "./ThemeToggle.jsx";
import LangToggle from "./LangToggle.jsx";
import { NAV, BRAND } from "../data/site.js";
import { useT } from "../context/LanguageContext.jsx";

export default function Navbar() {
  const t = useT();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="hidden bg-brand-blueDark text-white md:block dark:bg-slate-900">
        <div className="container-x flex h-9 items-center justify-between text-xs">
          <div className="flex items-center gap-5 opacity-90">
            <span>{t.common.emergency}</span>
            <span className="opacity-50">|</span>
            <span>{t.common.tagline}</span>
          </div>
          <div className="flex items-center gap-4">
            <a href={BRAND.socials.whatsapp} className="flex items-center gap-1.5 hover:text-brand-greenLight">
              <FaWhatsapp /> {t.common.whatsapp}
            </a>
            <a href={`tel:${BRAND.phoneRaw}`} className="flex items-center gap-1.5 hover:text-brand-greenLight">
              <FaPhoneAlt /> {BRAND.phone}
            </a>
          </div>
        </div>
      </div>

      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={`sticky top-0 z-50 transition-all ${
          scrolled
            ? "bg-white/90 backdrop-blur-md shadow-[0_6px_20px_-12px_rgba(15,76,159,.25)] dark:bg-slate-900/90 dark:shadow-[0_6px_20px_-12px_rgba(0,0,0,.6)]"
            : "bg-surface"
        }`}
      >
        <div className="container-x flex h-20 items-center justify-between">
          <Link to="/" className="group">
            <Logo />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {NAV.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                end={n.to === "/"}
                className={({ isActive }) =>
                  `relative rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                    isActive
                      ? "text-brand-blue dark:text-brand-greenLight"
                      : "text-slate-600 hover:text-brand-blue dark:text-slate-400 dark:hover:text-white"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {t.nav[n.key]}
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 -z-10 rounded-full bg-brand-mist dark:bg-slate-800"
                        transition={{ type: "spring", stiffness: 300, damping: 28 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            <LangToggle />
            <ThemeToggle />
            <Link to="/contact" className="btn-primary !py-2.5 !px-5 text-sm">
              {t.common.bookCaregiver}
            </Link>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle />
            <button
              className="grid h-11 w-11 place-items-center rounded-xl border border-soft text-brand-blue dark:text-brand-greenLight"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {open ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-card bg-surface lg:hidden"
            >
              <div className="container-x flex flex-col gap-1 py-4">
                {NAV.map((n) => (
                  <NavLink
                    key={n.to}
                    to={n.to}
                    end={n.to === "/"}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `rounded-xl px-4 py-3 text-sm font-semibold ${
                        isActive
                          ? "bg-brand-mist text-brand-blue dark:bg-slate-800 dark:text-brand-greenLight"
                          : "text-slate-700 hover:bg-brand-mist dark:text-slate-300 dark:hover:bg-slate-800"
                      }`
                    }
                  >
                    {t.nav[n.key]}
                  </NavLink>
                ))}
                <div className="mt-3 flex items-center justify-between">
                  <LangToggle />
                  <a href={`tel:${BRAND.phoneRaw}`} className="btn-primary !py-2 !px-4 text-sm">
                    <FaPhoneAlt /> {t.common.callUs}
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}
