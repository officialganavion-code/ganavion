import { motion } from "framer-motion";
import { FaArrowRight, FaRegClock } from "react-icons/fa";
import PageWrapper from "../components/PageWrapper.jsx";
import PageHero from "../components/PageHero.jsx";
import { BLOG_KEYS } from "../data/site.js";
import { useT } from "../context/LanguageContext.jsx";

export default function Blog() {
  const t = useT();
  const [featured, ...rest] = BLOG_KEYS;
  const featuredTr = t.blogSection.items[featured.id];

  return (
    <PageWrapper>
      <PageHero
        chip={t.blogSection.chip}
        title={t.blogSection.pageTitle}
        subtitle={t.blogSection.pageSubtitle}
        breadcrumbs={[t.nav.blog]}
      />

      <section className="section bg-surface">
        <div className="container-x">
          <motion.article
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group mb-14 grid overflow-hidden rounded-3xl border border-card bg-surface shadow-soft lg:grid-cols-2"
          >
            <div className="relative h-72 overflow-hidden lg:h-auto">
              <img src={featured.img} alt={featuredTr.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
              <span className="absolute left-4 top-4 rounded-full bg-brand-gradient px-3 py-1 text-xs font-semibold text-white shadow-soft">
                {t.blogSection.featured} · {featuredTr.tag}
              </span>
            </div>
            <div className="p-8 lg:p-10">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted">
                <FaRegClock /> {featured.date}
              </div>
              <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight text-heading lg:text-4xl">{featuredTr.title}</h2>
              <p className="mt-4 text-body">{featuredTr.excerpt}</p>
              <button className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-blue dark:text-brand-greenLight">
                {t.common.readArticle} <FaArrowRight />
              </button>
            </div>
          </motion.article>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((b, i) => {
              const tr = t.blogSection.items[b.id];
              return (
                <motion.article
                  key={b.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  whileHover={{ y: -8 }}
                  className="group overflow-hidden rounded-3xl border border-card bg-surface shadow-soft"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img src={b.img} alt={tr.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                    <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-brand-blue backdrop-blur">{tr.tag}</span>
                  </div>
                  <div className="p-6">
                    <div className="text-xs uppercase tracking-wider text-muted">{b.date}</div>
                    <h3 className="mt-2 font-display text-lg font-bold text-heading group-hover:text-brand-blue dark:group-hover:text-brand-greenLight">{tr.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-body line-clamp-2">{tr.excerpt}</p>
                    <button className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue dark:text-brand-greenLight">
                      {t.common.readMore} <FaArrowRight className="text-xs" />
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
