import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaArrowLeft } from "react-icons/fa";
import PageWrapper from "../components/PageWrapper.jsx";
import { useT } from "../context/LanguageContext.jsx";

export default function NotFound() {
  const t = useT();
  return (
    <PageWrapper>
      <section className="grid min-h-[70vh] place-items-center bg-surface-2">
        <div className="container-x text-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 14 }}
            className="font-display text-8xl font-extrabold gradient-text sm:text-9xl"
          >
            404
          </motion.div>
          <h1 className="mt-4 font-display text-3xl font-bold text-heading">{t.notFound.title}</h1>
          <p className="mt-3 text-body">{t.notFound.desc}</p>
          <Link to="/" className="btn-primary mt-8">
            <FaArrowLeft /> {t.common.backHome}
          </Link>
        </div>
      </section>
    </PageWrapper>
  );
}
