import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import {
  FaHeartbeat,
  FaUserNurse,
  FaHandHoldingMedical,
  FaStethoscope,
  FaPills,
  FaShieldAlt,
} from "react-icons/fa";

const FACES = [
  { Icon: FaHeartbeat, key: "front" },
  { Icon: FaUserNurse, key: "back" },
  { Icon: FaHandHoldingMedical, key: "right" },
  { Icon: FaStethoscope, key: "left" },
  { Icon: FaPills, key: "top" },
  { Icon: FaShieldAlt, key: "bottom" },
];

export default function Cube3D({ size = 200, interactive = false, className = "" }) {
  const stageRef = useRef(null);
  const rotateX = useMotionValue(-15);
  const rotateY = useMotionValue(0);
  const sprX = useSpring(rotateX, { stiffness: 90, damping: 16, mass: 0.5 });
  const sprY = useSpring(rotateY, { stiffness: 90, damping: 16, mass: 0.5 });
  const [hovering, setHovering] = useState(false);

  // Auto-spin when not interacting
  useEffect(() => {
    if (interactive && hovering) return;
    let raf;
    let last = performance.now();
    const tick = (t) => {
      const dt = (t - last) / 1000;
      last = t;
      rotateY.set(rotateY.get() + dt * 22); // 22 deg/sec
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [hovering, interactive, rotateY]);

  function handlePointer(clientX, clientY) {
    if (!interactive || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const px = (clientX - rect.left) / rect.width; // 0..1
    const py = (clientY - rect.top) / rect.height;
    rotateY.set(px * 360 - 180);
    rotateX.set(20 - py * 50);
  }

  const half = size / 2;

  const faceTransforms = {
    front: `rotateY(0deg)   translateZ(${half}px)`,
    back: `rotateY(180deg) translateZ(${half}px)`,
    right: `rotateY(90deg)  translateZ(${half}px)`,
    left: `rotateY(-90deg) translateZ(${half}px)`,
    top: `rotateX(90deg)  translateZ(${half}px)`,
    bottom: `rotateX(-90deg) translateZ(${half}px)`,
  };

  return (
    <div
      ref={stageRef}
      className={`relative grid place-items-center ${className}`}
      style={{ width: size, height: size, perspective: size * 5 }}
      onMouseMove={(e) => handlePointer(e.clientX, e.clientY)}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onTouchMove={(e) => {
        const t = e.touches[0];
        if (t) handlePointer(t.clientX, t.clientY);
      }}
      onTouchStart={() => setHovering(true)}
      onTouchEnd={() => setHovering(false)}
    >
      <motion.div
        className="relative"
        style={{
          width: size,
          height: size,
          transformStyle: "preserve-3d",
          rotateX: sprX,
          rotateY: sprY,
        }}
      >
        {FACES.map(({ Icon, key }) => (
          <div
            key={key}
            className="absolute inset-0 grid place-items-center rounded-[18%] text-white"
            style={{
              transform: faceTransforms[key],
              background: "linear-gradient(135deg, rgba(15,76,159,.95), rgba(34,160,107,.95))",
              boxShadow:
                "0 25px 60px -25px rgba(15,76,159,.6), inset 0 0 0 1px rgba(255,255,255,.18)",
              fontSize: size * 0.32,
              backdropFilter: "blur(6px)",
            }}
          >
            <Icon />
          </div>
        ))}
      </motion.div>
    </div>
  );
}
