import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { NAME_THOUGHTS, NAME_SEARCH_FALLBACK } from "../data/content.js";
import { SectionHeading } from "./SectionHeading.jsx";

/* Build a flat lookup once: alias -> message. */
function useLookup() {
  return useMemo(() => {
    const map = new Map();
    for (const entry of NAME_THOUGHTS) {
      for (const key of entry.keys) map.set(key.toLowerCase().trim(), entry.message);
    }
    return map;
  }, []);
}

/* ----------------------- ON-PAGE ENTRY CARD ---------------------- */
export function NameSearchEntry({ onOpen }) {
  return (
    <section id="search" className="container-edge py-24 md:py-36">
      <SectionHeading
        index="06 — Name Search"
        title="What I think about you."
        kicker="Type a name"
      />
      <button
        onClick={onOpen}
        data-cursor="search"
        className="group flex w-full items-center justify-between border hairline p-8 text-left transition-colors duration-300 hover:bg-acid hover:text-ink md:p-14"
      >
        <span className="font-display text-3xl font-medium tracking-crush md:text-5xl">
          Search your name&hellip;
        </span>
        <span className="font-mono text-xs uppercase tracking-[0.25em]">Open &rarr;</span>
      </button>
    </section>
  );
}

/* ------------------------ SEARCH MODAL --------------------------- */
export function NameSearchModal() {
  const lookup = useLookup();
  const [query, setQuery] = useState("");
  const [result, setResult] = useState(null); // { name, message, found }

  const submit = (e) => {
    e.preventDefault();
    const key = query.toLowerCase().trim();
    if (!key) return;
    const message = lookup.get(key);
    setResult({
      name: query.trim(),
      message: message || NAME_SEARCH_FALLBACK,
      found: Boolean(message),
    });
  };

  return (
    <div className="mx-auto flex min-h-full max-w-3xl flex-col justify-center px-5 py-24 sm:px-8">
      <span className="section-index">What I think about you</span>

      <form onSubmit={submit} className="mt-8">
        <div className="relative">
          <input
            autoFocus
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setResult(null);
            }}
            placeholder="Type a name"
            aria-label="Type a name"
            className="w-full bg-transparent pb-4 font-display text-4xl font-medium tracking-tightest text-paper placeholder:text-paper/25 focus:outline-none md:text-7xl"
          />
          {/* sharp animated underline */}
          <span className="block h-[3px] w-full bg-paper/20">
            <motion.span
              className="block h-full bg-acid"
              initial={false}
              animate={{ width: query ? "100%" : "0%" }}
              transition={{ ease: [0.16, 1, 0.3, 1], duration: 0.5 }}
            />
          </span>
        </div>

        <button type="submit" data-cursor="reveal" className="btn btn-primary mt-8">
          Reveal
        </button>
      </form>

      <AnimatePresence mode="wait">
        {result && (
          <motion.div
            key={result.name + result.message}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="mt-14 border-t hairline pt-8"
          >
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-acid">
              {result.found ? result.name : "Hmm"}
            </span>
            <p className="mt-4 font-display text-2xl leading-snug tracking-crush md:text-4xl">
              {result.message}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
