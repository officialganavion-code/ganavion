import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

export default function Tilt3DCard({
  children,
  className = "",
  maxTilt = 9,
  scale = 1.03,
  glare = true,
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const xs = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const ys = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });

  const rotateX = useTransform(ys, [-0.5, 0.5], [`${maxTilt}deg`, `-${maxTilt}deg`]);
  const rotateY = useTransform(xs, [-0.5, 0.5], [`-${maxTilt}deg`, `${maxTilt}deg`]);
  const glareX = useTransform(xs, [-0.5, 0.5], ["0%", "100%"]);
  const glareY = useTransform(ys, [-0.5, 0.5], ["0%", "100%"]);

  function onMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(px);
    y.set(py);
  }
  function onLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      whileHover={{ scale }}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        transformPerspective: 1100,
      }}
      className={`relative ${className}`}
    >
      <div style={{ transform: "translateZ(0)" }}>{children}</div>
      {glare && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 mix-blend-overlay transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(circle at ${glareX.get()}% ${glareY.get()}%, rgba(255,255,255,.35), transparent 55%)`,
          }}
        />
      )}
    </motion.div>
  );
}
