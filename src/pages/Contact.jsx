import { useState } from "react";
import { motion } from "framer-motion";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaClock, FaCheckCircle, FaWhatsapp } from "react-icons/fa";
import PageWrapper from "../components/PageWrapper.jsx";
import PageHero from "../components/PageHero.jsx";
import { BRAND, SERVICES } from "../data/site.js";
import { useT, useLang } from "../context/LanguageContext.jsx";

export default function Contact() {
  const t = useT();
  const { lang } = useLang();
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "", service: SERVICES[0].id, message: "" });

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const onSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: "", phone: "", email: "", service: SERVICES[0].id, message: "" });
  };

  const cards = [
    { Icon: FaPhoneAlt, label: t.contactPage.cards.call, value: BRAND.phone, href: `tel:${BRAND.phoneRaw}` },
    { Icon: FaWhatsapp, label: t.contactPage.cards.whatsapp, value: t.contactPage.cards.whatsappSub, href: BRAND.socials.whatsapp },
    { Icon: FaEnvelope, label: t.contactPage.cards.email, value: BRAND.email, href: `mailto:${BRAND.email}` },
    { Icon: FaMapMarkerAlt, label: t.contactPage.cards.visit, value: BRAND.address },
  ];

  return (
    <PageWrapper>
      <PageHero
        chip={t.contactPage.hero.chip}
        title={t.contactPage.hero.title}
        subtitle={t.contactPage.hero.subtitle}
        breadcrumbs={[t.nav.contact]}
      />

      <section className="section bg-surface">
        <div className="container-x grid gap-10 lg:grid-cols-[1.3fr_1fr]">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-card bg-surface p-8 shadow-soft sm:p-10"
          >
            <h2 className="subheading">{t.contactPage.form.title}</h2>
            <p className="mt-2 text-body">{t.contactPage.form.subtitle}</p>

            <form onSubmit={onSubmit} className="mt-8 grid gap-5 sm:grid-cols-2">
              <Field label={t.contactPage.form.name} name="name" value={form.name} onChange={onChange} required />
              <Field label={t.contactPage.form.phone} name="phone" type="tel" value={form.phone} onChange={onChange} required />
              <Field label={t.contactPage.form.email} name="email" type="email" value={form.email} onChange={onChange} className="sm:col-span-2" />
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-muted">{t.contactPage.form.service}</label>
                <select name="service" value={form.service} onChange={onChange} className="input-field">
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.id}>{t.services.items[s.id].title}</option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-muted">{t.contactPage.form.message}</label>
                <textarea
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={onChange}
                  placeholder={t.contactPage.form.placeholder}
                  className="input-field resize-none"
                />
              </div>
              <div className="sm:col-span-2">
                <button type="submit" className="btn-primary w-full justify-center">
                  {t.common.requestCallback}
                </button>
                {sent && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 flex items-center gap-2 rounded-2xl bg-emerald-50 p-4 text-sm font-semibold text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300"
                  >
                    <FaCheckCircle /> {t.contactPage.form.success}
                  </motion.div>
                )}
              </div>
            </form>
          </motion.div>

          <div className="space-y-4">
            {cards.map((c, i) => {
              const Tag = c.href ? "a" : "div";
              return (
                <motion.div
                  key={c.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                >
                  <Tag
                    href={c.href}
                    target={c.href && c.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="card flex items-start gap-4"
                  >
                    <div className="grid h-12 w-12 flex-shrink-0 place-items-center rounded-2xl bg-brand-gradient text-white shadow-soft">
                      <c.Icon />
                    </div>
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-muted">{c.label}</div>
                      <div className="font-display text-lg font-bold text-heading">{c.value}</div>
                    </div>
                  </Tag>
                </motion.div>
              );
            })}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="card flex items-start gap-4"
            >
              <div className="grid h-12 w-12 flex-shrink-0 place-items-center rounded-2xl bg-brand-green text-white shadow-soft">
                <FaClock />
              </div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-muted">{t.contactPage.cards.hours}</div>
                <div className="font-display text-lg font-bold text-heading">
                  {lang === "ta" ? BRAND.hoursTa : BRAND.hoursEn}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section bg-surface-2 pt-0">
        <div className="container-x">
          <div className="overflow-hidden rounded-3xl border border-card shadow-soft">
            <iframe
              title="Ganavion Coimbatore"
              src="https://www.google.com/maps?q=Coimbatore&output=embed"
              className="h-[420px] w-full"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}

function Field({ label, name, value, onChange, type = "text", required, className = "" }) {
  return (
    <div className={className}>
      <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-muted">{label}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        className="input-field"
      />
    </div>
  );
}
