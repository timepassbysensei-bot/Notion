import { Marquee } from "./Marquee.jsx";
import { MARQUEE_WORDS } from "../data/content.js";

export function Footer() {
  return (
    <footer className="border-t hairline">
      <div className="border-b hairline py-6">
        <Marquee words={MARQUEE_WORDS} speed={30} reverse />
      </div>
      <div className="container-edge flex flex-col gap-4 py-8 md:flex-row md:items-center md:justify-between">
        <span className="font-display text-2xl tracking-tightest">
          RAVI DEY<span className="text-acid">.</span>
        </span>
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-smoke">
          © {new Date().getFullYear()} Sleep Sensei — Built kinetic.
        </span>
      </div>
    </footer>
  );
}
