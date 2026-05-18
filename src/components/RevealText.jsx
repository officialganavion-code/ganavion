import { motion } from "framer-motion";

/**
 * Word-by-word blur-in reveal — Apple-style headline animation.
 * Pass plain text via `text` (single line) or wrap multi-line yourself.
 */
export default function RevealText({ text, className = "", delay = 0, stagger = 0.06 }) {
  const words = String(text).split(" ");
  return (
    <span className={`inline-block ${className}`}>
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-1 align-bottom">
          <motion.span
            initial={{ opacity: 0, y: "0.55em", filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{
              duration: 0.9,
              ease: [0.22, 1, 0.36, 1],
              delay: delay + i * stagger,
            }}
            className="inline-block"
          >
            {w}
            {i < words.length - 1 && " "}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
