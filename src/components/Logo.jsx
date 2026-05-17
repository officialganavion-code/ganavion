import { motion } from "framer-motion";

export default function Logo({ className = "", textClassName = "" }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <motion.div
        initial={{ rotate: -20, scale: 0.7, opacity: 0 }}
        animate={{ rotate: 0, scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 220, damping: 14 }}
        className="relative grid h-10 w-10 place-items-center rounded-xl bg-brand-gradient text-white shadow-soft"
      >
        <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
          <path
            d="M12 21s-7-4.5-9-9a5.5 5.5 0 0 1 9-5 5.5 5.5 0 0 1 9 5c-2 4.5-9 9-9 9Z"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M8 12h2l1.5-3 2 6L15 12h2" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="absolute -inset-1 rounded-xl border border-white/40 opacity-0 group-hover:opacity-100" />
      </motion.div>
      <div className={`leading-none ${textClassName}`}>
        <div className="font-display text-xl font-extrabold tracking-tight">
          <span className="text-brand-blue dark:text-brand-blueLight">GLANN</span>
          <span className="text-brand-green dark:text-brand-greenLight">VION</span>
        </div>
        <div className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
          Your Health · Our Mission
        </div>
      </div>
    </div>
  );
}
