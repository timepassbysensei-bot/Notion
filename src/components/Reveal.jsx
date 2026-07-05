import { motion } from "framer-motion";

/**
 * Mask-reveal wrapper. Children slide up from behind an overflow-clip,
 * giving headings that editorial "rise into frame" feel on scroll.
 * `as` lets you keep semantic tags (h2, p, span, div...).
 */
export function Reveal({
  children,
  as = "div",
  delay = 0,
  duration = 0.8,
  y = "110%",
  className = "",
  once = true,
  amount = 0.4,
}) {
  const MotionTag = motion[as] || motion.div;

  return (
    <span
      className="block overflow-hidden"
      style={{ paddingBottom: "0.05em", marginBottom: "-0.05em" }}
    >
      <MotionTag
        className={className}
        initial={{ y }}
        whileInView={{ y: 0 }}
        viewport={{ once, amount }}
        transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </MotionTag>
    </span>
  );
}

/** Simple stagger-fade-up for lists of cards. */
export function FadeUp({ children, delay = 0, className = "", y = 40 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
