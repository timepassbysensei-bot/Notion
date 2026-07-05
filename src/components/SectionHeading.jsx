import { Reveal } from "./Reveal.jsx";

/**
 * Editorial section header: a large monospaced index (01 / 02 …), a
 * hairline rule, and a massive brutalist title that mask-reveals on scroll.
 */
export function SectionHeading({ index, title, kicker }) {
  return (
    <header className="mb-12 md:mb-20">
      <div className="flex items-baseline justify-between border-b hairline pb-4">
        <span className="section-index">{index}</span>
        {kicker && <span className="section-index">{kicker}</span>}
      </div>
      <div className="mt-6">
        <Reveal
          as="h2"
          className="font-display font-semibold leading-[0.92] tracking-tightest text-huge"
        >
          {title}
        </Reveal>
      </div>
    </header>
  );
}
