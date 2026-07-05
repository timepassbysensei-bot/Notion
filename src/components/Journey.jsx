import { motion } from "framer-motion";
import { JOURNEY } from "../data/content.js";
import { SectionHeading } from "./SectionHeading.jsx";

/** Bento cell that inverts to the accent colour on hover. */
function Cell({ children, big = false, tone = "acid" }) {
  const hoverBg = tone === "acid" ? "hover:bg-acid" : "hover:bg-blaze";
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      data-cursor=""
      className={`group relative flex items-end border hairline bg-ink p-5 md:p-6 transition-colors duration-300 ${hoverBg} hover:text-ink ${
        big ? "md:row-span-2" : ""
      }`}
    >
      <span
        className={`${
          big ? "text-2xl md:text-3xl" : "text-lg md:text-xl"
        } font-display font-medium leading-tight tracking-crush`}
      >
        {children}
      </span>
    </motion.div>
  );
}

export function Journey() {
  return (
    <section id="journey" className="container-edge py-24 md:py-36">
      <SectionHeading
        index="02 — Journey"
        title="Wins & lessons."
        kicker="Entrepreneurial"
      />

      <div className="grid gap-4 lg:grid-cols-2">
        {/* SUCCESSFUL */}
        <div>
          <div className="mb-4 flex items-center gap-3">
            <span className="h-2.5 w-2.5 bg-acid" />
            <h3 className="font-mono text-xs uppercase tracking-[0.25em] text-paper/70">
              Successful ventures
            </h3>
          </div>
          <div className="grid auto-rows-[minmax(120px,1fr)] grid-cols-2 gap-4">
            {JOURNEY.successful.map((item, i) => (
              <Cell key={item} big={i === 0} tone="acid">
                {item}
              </Cell>
            ))}
          </div>
        </div>

        {/* EXPERIMENTS */}
        <div>
          <div className="mb-4 flex items-center gap-3">
            <span className="h-2.5 w-2.5 bg-blaze" />
            <h3 className="font-mono text-xs uppercase tracking-[0.25em] text-paper/70">
              Experiments & lessons
            </h3>
          </div>
          <div className="grid auto-rows-[minmax(120px,1fr)] grid-cols-2 gap-4">
            {JOURNEY.experiments.map((item, i) => (
              <Cell key={item} big={i === 0} tone="blaze">
                {item}
              </Cell>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
