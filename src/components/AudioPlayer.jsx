import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const AUDIO_SRC =
  import.meta.env.VITE_AUDIO_SRC ||
  // Placeholder loop — swap via VITE_AUDIO_SRC.
  "https://cdn.example.com/sleepsensei-loop.mp3";

/**
 * Floating vinyl record fixed to a corner. Click to toggle playback;
 * while playing it spins and emits subtle expanding rings.
 */
export function AudioPlayer() {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = new Audio(AUDIO_SRC);
    el.loop = true;
    el.preload = "none";
    el.volume = 0.55;
    el.addEventListener("canplay", () => setReady(true));
    audioRef.current = el;
    return () => {
      el.pause();
      audioRef.current = null;
    };
  }, []);

  const toggle = async () => {
    const el = audioRef.current;
    if (!el) return;
    try {
      if (playing) {
        el.pause();
        setPlaying(false);
      } else {
        await el.play();
        setPlaying(true);
      }
    } catch {
      // Autoplay/network blocked — keep UI in the "off" state silently.
      setPlaying(false);
    }
  };

  return (
    <div className="fixed bottom-5 left-5 z-[70]">
      <button
        onClick={toggle}
        data-cursor={playing ? "pause" : "play"}
        aria-label={playing ? "Pause music" : "Play music"}
        aria-pressed={playing}
        className="relative grid h-14 w-14 place-items-center rounded-full border border-paper/25 bg-ink/70 backdrop-blur-sm"
      >
        {/* expanding rings */}
        <AnimatePresence>
          {playing &&
            [0, 0.6, 1.2].map((delay) => (
              <motion.span
                key={delay}
                className="absolute inset-0 rounded-full border border-acid/60"
                initial={{ scale: 1, opacity: 0.7 }}
                animate={{ scale: 2.1, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: 1.8,
                  delay,
                  repeat: Infinity,
                  ease: "easeOut",
                }}
              />
            ))}
        </AnimatePresence>

        {/* vinyl */}
        <motion.span
          className="relative grid h-11 w-11 place-items-center rounded-full bg-paper"
          animate={{ rotate: playing ? 360 : 0 }}
          transition={
            playing
              ? { duration: 3, repeat: Infinity, ease: "linear" }
              : { duration: 0.4 }
          }
        >
          <span className="absolute inset-0 rounded-full border-[6px] border-ink/90" />
          <span className="h-2.5 w-2.5 rounded-full bg-acid" />
        </motion.span>
      </button>
      {!ready && (
        <span className="sr-only">Audio track not yet loaded.</span>
      )}
    </div>
  );
}
