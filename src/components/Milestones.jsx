import { motion } from "framer-motion";
import { MILESTONES } from "../data/content.js";
import { SectionHeading } from "./SectionHeading.jsx";

/**
 * Editorial vertical timeline: a single hairline spine with sharp square
 * nodes. Each entry fades up as it enters the viewport.
 */
export function Milestones() {
  return (
    <section id="milestones" className="container-edge py-24 md:py-36">
      <SectionHeading
        index="03 — Milestones"
        title="The receipts."
        kicker="Timeline"
      />

      <div className="relative ml-2 border-l hairline pl-8 md:pl-14">
        {MILESTONES.map((m, i) => (
          <motion.div
            key={`${m.year}-${i}`}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="relative pb-12 last:pb-0"
          >
            {/* node */}
            <span className="absolute -left-[41px] top-1 h-3 w-3 bg-acid md:-left-[59px]" />
            <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:gap-8">
              <span className="font-display text-3xl font-semibold tracking-tightest text-paper/50 md:text-5xl">
                {m.year}
              </span>
              <p className="max-w-2xl text-lg text-paper/90 md:text-2xl">
                {m.text}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
