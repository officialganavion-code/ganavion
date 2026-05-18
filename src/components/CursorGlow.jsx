import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * Soft cursor-tracking glow. Sits behind everything via mix-blend-mode.
 * Disabled on touch / coarse-pointer devices.
 */
export default function CursorGlow() {
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const xs = useSpring(x, { stiffness: 160, damping: 22, mass: 0.5 });
  const ys = useSpring(y, { stiffness: 160, damping: 22, mass: 0.5 });

  useEffect(() => {
    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    if (isCoarse) return;
    const onMove = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [x, y]);

  return (
    <motion.div
      aria-hidden
      style={{
        x: xs,
        y: ys,
        translateX: "-50%",
        translateY: "-50%",
      }}
      className="pointer-events-none fixed left-0 top-0 z-[60] h-[420px] w-[420px] rounded-full opacity-60 mix-blend-screen blur-3xl"
    >
      <div className="h-full w-full rounded-full bg-[radial-gradient(circle_at_center,rgba(34,160,107,.45),rgba(15,76,159,.25)_45%,transparent_70%)]" />
    </motion.div>
  );
}
