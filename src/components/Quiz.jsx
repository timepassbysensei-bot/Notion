import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { QUIZ, QUIZ_INTRO } from "../data/content.js";
import { SectionHeading } from "./SectionHeading.jsx";

/* ----------------------- ON-PAGE ENTRY CARD ---------------------- */
export function QuizEntry({ onOpen }) {
  return (
    <section id="quiz" className="container-edge py-24 md:py-36">
      <SectionHeading index="05 — Quiz" title="Test your knowledge." kicker="20 questions" />

      <button
        onClick={onOpen}
        data-cursor="start"
        className="group relative block w-full overflow-hidden border hairline p-8 text-left transition-colors duration-300 hover:bg-acid hover:text-ink md:p-14"
      >
        <span className="section-index group-hover:text-ink/70">Interactive</span>
        <p className="mt-6 max-w-3xl font-display text-3xl font-medium leading-tight tracking-crush md:text-5xl">
          {QUIZ_INTRO}
        </p>
        <span className="mt-10 inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em]">
          Start the quiz
          <span className="transition-transform duration-300 group-hover:translate-x-2">
            &rarr;
          </span>
        </span>
      </button>
    </section>
  );
}

/* --------------------- FULL-SCREEN QUIZ GAME --------------------- */
export function QuizGame({ onClose }) {
  const [step, setStep] = useState(0); // 0..QUIZ.length-1, then === length = results
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0); // hidden until the end
  const total = QUIZ.length;
  const finished = step >= total;

  const current = QUIZ[step];

  const choose = (i) => {
    if (selected !== null) return;
    setSelected(i);
    if (current.correct.includes(i)) setScore((s) => s + 5);
  };

  const next = () => {
    setSelected(null);
    setStep((s) => s + 1);
  };

  const restart = () => {
    setSelected(null);
    setScore(0);
    setStep(0);
  };

  const verdict =
    score >= 90
      ? "Certified insider. You basically know me better than I know myself."
      : score >= 60
      ? "Solid. You've clearly been paying attention."
      : score >= 30
      ? "Not bad — but there's more to the story."
      : "Rookie numbers. Time to get to know me properly.";

  return (
    <div className="mx-auto flex min-h-full max-w-4xl flex-col px-5 py-24 sm:px-8">
      {/* progress */}
      {!finished && (
        <div className="mb-10">
          <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.25em] text-smoke">
            <span>
              Q {String(step + 1).padStart(2, "0")} / {total}
            </span>
            <span>Every right answer = 5%</span>
          </div>
          <div className="mt-3 h-px w-full bg-paper/15">
            <motion.div
              className="h-full bg-acid"
              initial={false}
              animate={{ width: `${(step / total) * 100}%` }}
              transition={{ ease: [0.16, 1, 0.3, 1], duration: 0.5 }}
            />
          </div>
        </div>
      )}

      <AnimatePresence mode="wait">
        {!finished ? (
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-1 flex-col"
          >
            <h3 className="font-display text-4xl font-semibold leading-tight tracking-tightest md:text-6xl">
              {current.q}
            </h3>

            <div className="mt-10 grid gap-3">
              {current.options.map((opt, i) => {
                const isSelected = selected === i;
                const isCorrect = current.correct.includes(i);
                const reveal = selected !== null;
                let state =
                  "border-paper/25 hover:border-acid hover:bg-acid hover:text-ink";
                if (reveal && isCorrect)
                  state = "border-acid bg-acid text-ink";
                else if (reveal && isSelected && !isCorrect)
                  state = "border-blaze bg-blaze/10 text-blaze line-through";
                else if (reveal) state = "border-paper/10 text-paper/40";

                return (
                  <button
                    key={opt}
                    onClick={() => choose(i)}
                    disabled={reveal}
                    data-cursor=""
                    className={`flex items-center gap-4 border px-5 py-4 text-left font-display text-xl tracking-crush transition-colors duration-200 md:text-2xl ${state}`}
                  >
                    <span className="font-mono text-xs opacity-60">
                      {String.fromCharCode(65 + i)}
                    </span>
                    {opt}
                  </button>
                );
              })}
            </div>

            <div className="mt-8 flex items-center justify-between">
              <span className="font-mono text-xs text-smoke">
                {current.note && selected !== null ? current.note : "\u00A0"}
              </span>
              <button
                onClick={next}
                disabled={selected === null}
                data-cursor={step + 1 === total ? "reveal" : "next"}
                className="btn btn-primary disabled:cursor-not-allowed disabled:opacity-30"
              >
                {step + 1 === total ? "Reveal score" : "Next"}
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="results"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-1 flex-col items-center justify-center text-center"
          >
            <span className="section-index">Your score</span>
            <div className="my-4 font-display font-semibold leading-none tracking-tightest text-mega text-acid">
              {score}%
            </div>
            <p className="max-w-xl text-lg text-paper/80 md:text-2xl">{verdict}</p>
            <div className="mt-12 flex flex-wrap justify-center gap-4">
              <button onClick={restart} data-cursor="retry" className="btn btn-ghost">
                Try again
              </button>
              <button onClick={onClose} data-cursor="done" className="btn btn-primary">
                Done
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
