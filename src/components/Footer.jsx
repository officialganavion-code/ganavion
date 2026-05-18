import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaYoutube, FaWhatsapp, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import Logo from "./Logo.jsx";
import WaveDivider from "./WaveDivider.jsx";
import { BRAND, NAV, SERVICES } from "../data/site.js";
import { useT } from "../context/LanguageContext.jsx";

export default function Footer() {
  const t = useT();
  return (
    <>
    <WaveDivider />
    <footer className="relative overflow-hidden bg-brand-ink text-slate-300 dark:bg-slate-950">
      <div className="absolute -top-32 -right-32 h-72 w-72 rounded-full bg-brand-blue/30 blur-3xl" />
      <div className="absolute -bottom-32 -left-32 h-72 w-72 rounded-full bg-brand-green/20 blur-3xl" />

      <div className="container-x relative grid gap-10 py-16 md:grid-cols-4">
        <div>
          <div className="rounded-2xl bg-white/5 p-3 backdrop-blur">
            <Logo textClassName="!text-white [&>div:first-child>span]:!text-white [&>div:first-child>span:last-child]:!text-brand-greenLight" />
          </div>
          <p className="mt-4 text-sm leading-relaxed text-slate-400">{t.footer.desc}</p>
          <div className="mt-5 flex gap-2">
            {[
              { Icon: FaFacebookF, href: BRAND.socials.facebook },
              { Icon: FaInstagram, href: BRAND.socials.instagram },
              { Icon: FaYoutube, href: BRAND.socials.youtube },
              { Icon: FaWhatsapp, href: BRAND.socials.whatsapp },
            ].map(({ Icon, href }, i) => (
              <a
                key={i}
                href={href}
                className="grid h-10 w-10 place-items-center rounded-full bg-white/10 transition hover:-translate-y-1 hover:bg-brand-green"
              >
                <Icon className="text-sm" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="mb-4 font-display text-base font-semibold text-white">{t.footer.explore}</h4>
          <ul className="space-y-2 text-sm">
            {NAV.map((n) => (
              <li key={n.to}>
                <Link className="transition hover:text-brand-greenLight" to={n.to}>
                  {t.nav[n.key]}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-display text-base font-semibold text-white">{t.footer.topServices}</h4>
          <ul className="space-y-2 text-sm">
            {SERVICES.slice(0, 6).map((s) => (
              <li key={s.id}>
                <Link to="/services" className="transition hover:text-brand-greenLight">
                  {t.services.items[s.id].title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-display text-base font-semibold text-white">{t.footer.reach}</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-3">
              <FaMapMarkerAlt className="mt-1 text-brand-greenLight" />
              <span>{BRAND.address}</span>
            </li>
            <li className="flex gap-3">
              <FaPhoneAlt className="mt-1 text-brand-greenLight" />
              <a href={`tel:${BRAND.phoneRaw}`} className="hover:text-white">{BRAND.phone}</a>
            </li>
            <li className="flex gap-3">
              <FaEnvelope className="mt-1 text-brand-greenLight" />
              <a href={`mailto:${BRAND.email}`} className="hover:text-white">{BRAND.email}</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-5 text-xs text-slate-500 md:flex-row">
          <span>© {new Date().getFullYear()} Ganavion Hospitals. {t.footer.rights}</span>
          <span>{t.footer.bottom}</span>
        </div>
      </div>
    </footer>
    </>
  );
}
