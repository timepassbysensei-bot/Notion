import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { HERO } from "../data/content.js";
import { Marquee } from "./Marquee.jsx";
import { scrollToTarget } from "../hooks/useLenis.js";

/** Classic typewriter: types a name, holds, deletes, moves to the next. */
function useTypewriter(words, { type = 90, del = 45, hold = 1400 } = {}) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[index % words.length];
    let timeout;

    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), hold);
    } else if (deleting && text === "") {
      setDeleting(false);
      setIndex((i) => (i + 1) % words.length);
    } else {
      timeout = setTimeout(
        () => {
          setText((prev) =>
            deleting
              ? current.slice(0, prev.length - 1)
              : current.slice(0, prev.length + 1)
          );
        },
        deleting ? del : type
      );
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, index, words, type, del, hold]);

  return text;
}

export function Hero() {
  const typed = useTypewriter(HERO.names);

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-between pt-28 pb-6"
    >
      <div className="container-edge flex flex-1 flex-col justify-center">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="section-index mb-6"
        >
          Portfolio © {new Date().getFullYear()} — Creativity × AI × Strategy
        </motion.p>

        <h1 className="font-display font-semibold leading-[0.86] tracking-tightest text-mega">
          <motion.span
            className="block"
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            Hi, I&apos;m
          </motion.span>
          <span className="block text-acid">
            {typed}
            <span className="ml-1 inline-block w-[0.06em] animate-pulse bg-acid align-baseline">
              &nbsp;
            </span>
          </span>
        </h1>

        <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.7 }}
            className="max-w-xl text-base leading-relaxed text-paper/75 md:text-lg"
          >
            Welcome to{" "}
            <a
              href={HERO.siteUrl}
              target="_blank"
              rel="noreferrer"
              className="text-paper underline decoration-acid decoration-2 underline-offset-4"
            >
              sleepsensei.in
            </a>
            . I am a student, the founder of Sensei Marketing, a professional
            marketer, and a PR manager with ambitions as big as sitting next to
            Elon Musk one day. I blend creativity, AI, and strategy to build
            engaging digital experiences.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85, duration: 0.7 }}
            className="flex shrink-0 flex-wrap gap-4"
          >
            <button
              onClick={() => scrollToTarget("#contact")}
              data-cursor="say hi"
              className="btn btn-primary"
            >
              Work with me
            </button>
            <button
              onClick={() => scrollToTarget("#shreyas")}
              data-cursor="chat"
              className="btn btn-ghost"
            >
              Ask Shreyas AI
            </button>
          </motion.div>
        </div>
      </div>

      <div className="mt-8 border-y hairline py-4">
        <Marquee words={["PERFORMANCE", "CREATIVITY", "AI", "BRANDING"]} speed={26} />
      </div>
    </section>
  );
}
