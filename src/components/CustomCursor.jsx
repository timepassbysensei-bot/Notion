import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion.js";

/**
 * Inverse-color dot cursor that expands over any element flagged with
 * [data-cursor] (buttons, links, cards). Uses spring physics so it lags
 * and settles with weight. Disabled on touch / reduced-motion.
 */
export function CustomCursor() {
  const reduced = usePrefersReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [label, setLabel] = useState("");

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.6 });

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!fine || reduced) return;
    setEnabled(true);
    document.body.classList.add("custom-cursor");

    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const interactive = e.target.closest?.(
        "[data-cursor], a, button, input, textarea, [role='button']"
      );
      setHovering(Boolean(interactive));
      setLabel(interactive?.getAttribute?.("data-cursor") || "");
    };

    window.addEventListener("mousemove", move);
    return () => {
      window.removeEventListener("mousemove", move);
      document.body.classList.remove("custom-cursor");
    };
  }, [reduced, x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[100] flex items-center justify-center rounded-full mix-blend-difference"
      style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
      animate={{
        width: hovering ? 72 : 14,
        height: hovering ? 72 : 14,
        backgroundColor: "#f4f4f0",
      }}
      transition={{ type: "spring", stiffness: 400, damping: 28 }}
    >
      {hovering && label && label !== "close" && (
        <span className="font-mono text-[10px] uppercase tracking-widest text-ink">
          {label}
        </span>
      )}
    </motion.div>
  );
}
