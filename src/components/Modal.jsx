import { useEffect } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { useScrollLock } from "../hooks/useScrollLock.js";

/**
 * Full-screen, solid, opaque modal. The page behind it is scaled down by
 * <App>, so this simply owns the foreground: a sharp-bordered surface,
 * a persistent close affordance, ESC-to-close, and body scroll locking.
 */
export function Modal({ open, onClose, label, children }) {
  useScrollLock(open);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] bg-ink text-paper"
          role="dialog"
          aria-modal="true"
          aria-label={label}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 30 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="absolute inset-0 grain pointer-events-none" />

          <button
            onClick={onClose}
            data-cursor="close"
            className="fixed top-5 right-5 z-[90] flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] border border-paper/40 px-4 py-2 hover:bg-acid hover:text-ink hover:border-acid transition-colors"
            aria-label="Close"
          >
            Close <span className="text-lg leading-none">&times;</span>
          </button>

          <div className="relative h-full w-full overflow-y-auto overflow-x-hidden">
            {children}
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
