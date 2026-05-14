import { motion } from "framer-motion";
import { FaWhatsapp, FaPhoneAlt } from "react-icons/fa";
import { BRAND } from "../data/site.js";

export default function FloatingCTA() {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      <motion.a
        href={BRAND.socials.whatsapp}
        target="_blank"
        rel="noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.6, type: "spring", stiffness: 220 }}
        whileHover={{ scale: 1.08 }}
        className="relative grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-soft"
        aria-label="WhatsApp"
      >
        <span className="absolute inset-0 -z-10 animate-pulseRing rounded-full bg-[#25D366]/40" />
        <FaWhatsapp className="text-2xl" />
      </motion.a>
      <motion.a
        href={`tel:${BRAND.phoneRaw}`}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.8, type: "spring", stiffness: 220 }}
        whileHover={{ scale: 1.08 }}
        className="relative grid h-14 w-14 place-items-center rounded-full bg-brand-blue text-white shadow-soft"
        aria-label="Call"
      >
        <span className="absolute inset-0 -z-10 animate-pulseRing rounded-full bg-brand-blue/40" />
        <FaPhoneAlt />
      </motion.a>
    </div>
  );
}
