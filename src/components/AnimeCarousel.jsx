import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ANIME } from "../data/content.js";
import { SectionHeading } from "./SectionHeading.jsx";

/* ------------------- ON-PAGE HORIZONTAL STRIP -------------------- */
export function AnimeEntry({ onOpen }) {
  return (
    <section id="anime" className="py-24 md:py-36">
      <div className="container-edge">
        <SectionHeading
          index="07 — Anime"
          title="The watchlist."
          kicker="Reviews & ratings"
        />
      </div>

      {/* Massive titles, horizontally scrollable; click to open the gallery. */}
      <div className="no-scrollbar flex gap-10 overflow-x-auto px-5 pb-6 sm:px-8 lg:px-14">
        {ANIME.map((a, i) => (
          <button
            key={a.title}
            onClick={() => onOpen(i)}
            data-cursor="open"
            className="group shrink-0 text-left"
          >
            <span className="block font-display text-huge font-semibold uppercase leading-none tracking-tightest text-paper/15 transition-colors duration-300 group-hover:text-acid">
              {a.title}
            </span>
            <span className="mt-2 block font-mono text-xs uppercase tracking-[0.25em] text-smoke">
              {String(i + 1).padStart(2, "0")} · ★ {a.rating}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}

/* --------------------- FULL-SCREEN GALLERY ----------------------- */
export function AnimeGallery({ initialIndex = 0 }) {
  const [index, setIndex] = useState(initialIndex);
  const a = ANIME[index];

  const go = (dir) =>
    setIndex((i) => (i + dir + ANIME.length) % ANIME.length);

  return (
    <div className="mx-auto flex min-h-full max-w-6xl flex-col px-5 py-24 sm:px-8">
      <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.25em] text-smoke">
        <span>
          {String(index + 1).padStart(2, "0")} / {String(ANIME.length).padStart(2, "0")}
        </span>
        <span>Anime Gallery</span>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={a.title}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -30 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-1 flex-col justify-center py-8"
        >
          <div className="flex items-start justify-between gap-6">
            <h3 className="font-display font-semibold uppercase leading-[0.88] tracking-tightest text-giant">
              {a.title}
            </h3>
            <span className="shrink-0 border border-acid px-4 py-2 font-mono text-lg text-acid">
              ★ {a.rating}
            </span>
          </div>

          <p className="mt-6 max-w-3xl font-display text-2xl leading-snug tracking-crush text-paper/80 md:text-3xl">
            {a.vibe}
          </p>

          <div className="mt-12 grid gap-px border hairline bg-white/10 sm:grid-cols-2">
            <Field label="Best" value={a.best} />
            <Field label="Weak" value={a.weak} />
            <Field label="Review" value={a.review} full />
          </div>

          <a
            href={a.youtube}
            target="_blank"
            rel="noreferrer"
            data-cursor="watch"
            className="btn btn-primary mt-10 w-fit"
          >
            ▶ Watch on YouTube
          </a>
        </motion.div>
      </AnimatePresence>

      {/* navigation */}
      <div className="mt-6 flex items-center justify-between border-t hairline pt-6">
        <button onClick={() => go(-1)} data-cursor="prev" className="btn btn-ghost">
          &larr; Prev
        </button>
        <div className="no-scrollbar hidden max-w-xl gap-4 overflow-x-auto md:flex">
          {ANIME.map((item, i) => (
            <button
              key={item.title}
              onClick={() => setIndex(i)}
              className={`whitespace-nowrap font-mono text-xs uppercase tracking-[0.15em] transition-colors ${
                i === index ? "text-acid" : "text-smoke hover:text-paper"
              }`}
            >
              {item.title}
            </button>
          ))}
        </div>
        <button onClick={() => go(1)} data-cursor="next" className="btn btn-ghost">
          Next &rarr;
        </button>
      </div>
    </div>
  );
}

function Field({ label, value, full = false }) {
  return (
    <div className={`bg-ink p-6 ${full ? "sm:col-span-2" : ""}`}>
      <span className="font-mono text-xs uppercase tracking-[0.25em] text-acid">
        {label}
      </span>
      <p className="mt-2 text-lg text-paper/85">{value}</p>
    </div>
  );
}
