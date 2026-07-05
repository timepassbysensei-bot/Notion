import { useEffect, useState } from "react";
import { motion } from "framer-motion";

/**
 * Minimalist ~1.5s loader: a percentage counter races 0 → 100, then the
 * whole panel "shutters up" off the top, revealing the hero beneath.
 * Calls onComplete once the exit is done so <App> can drop it from the DOM.
 */
export function Loader({ onComplete }) {
  const [count, setCount] = useState(0);
  const [exit, setExit] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const DURATION = 1300;
    let raf;

    const tick = (now) => {
      const p = Math.min(1, (now - start) / DURATION);
      // ease-out so it decelerates into 100
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.round(eased * 100));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setExit(true);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-[110] flex items-end justify-between bg-ink px-5 pb-8 sm:px-8 lg:px-14"
      initial={{ y: 0 }}
      animate={exit ? { y: "-100%" } : { y: 0 }}
      transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
      onAnimationComplete={() => exit && onComplete?.()}
    >
      <span className="font-mono text-xs uppercase tracking-[0.3em] text-smoke">
        Sleep Sensei / Loading
      </span>
      <span className="font-display font-semibold leading-none tracking-tightest text-mega text-paper">
        {count}
        <span className="text-acid">%</span>
      </span>
    </motion.div>
  );
}
