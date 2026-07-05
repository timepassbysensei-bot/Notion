/**
 * Infinite, CSS-driven scrolling banner. A single track holds the words
 * duplicated once and animates translateX(0 → -50%), so the second copy
 * lands exactly where the first began — a seamless loop with zero JS
 * per frame. `speed` sets the loop duration (s); `reverse` flips it.
 */
export function Marquee({
  words,
  separator = "✦",
  speed = 22,
  reverse = false,
  className = "",
}) {
  const doubled = [...words, ...words];

  return (
    <div
      className={`relative flex w-full overflow-hidden select-none ${className}`}
      aria-hidden
    >
      <div
        className="flex shrink-0 items-center animate-marquee"
        style={{
          "--marquee-duration": `${speed}s`,
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        {doubled.map((w, i) => (
          <span key={i} className="flex items-center whitespace-nowrap">
            <span className="px-6 md:px-10 font-display font-medium uppercase tracking-tight">
              {w}
            </span>
            <span className="text-acid text-2xl">{separator}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
