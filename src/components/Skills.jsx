import { motion } from "framer-motion";
import { SKILLS } from "../data/content.js";
import { SectionHeading } from "./SectionHeading.jsx";

/**
 * Each skill is a massive line of type. A muted base layer sits underneath;
 * an accent-colored copy is clipped to `value%` width and expands on scroll,
 * so the word literally "fills up" from the left as its meter.
 */
function SkillRow({ label, value, index }) {
  return (
    <div className="group border-b hairline py-5 md:py-7">
      <div className="flex items-center justify-between gap-4">
        <div className="relative min-w-0 flex-1">
          {/* base (muted outline) */}
          <span className="block font-display font-semibold leading-none tracking-tightest text-giant text-paper/15">
            {label}
          </span>
          {/* accent fill, clipped left→right */}
          <motion.span
            aria-hidden
            className="absolute inset-0 block overflow-hidden whitespace-nowrap font-display font-semibold leading-none tracking-tightest text-giant text-acid"
            initial={{ width: "0%" }}
            whileInView={{ width: `${value}%` }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 1.2, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
          >
            {label}
          </motion.span>
        </div>

        <motion.span
          className="shrink-0 font-mono text-sm text-smoke md:text-base"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          {value}%
        </motion.span>
      </div>
    </div>
  );
}

export function Skills() {
  return (
    <section id="skills" className="container-edge py-24 md:py-36">
      <SectionHeading index="01 — Skills" title="What I do, loud." kicker="Capabilities" />
      <div className="border-t hairline">
        {SKILLS.map((s, i) => (
          <SkillRow key={s.label} {...s} index={i} />
        ))}
      </div>
    </section>
  );
}
