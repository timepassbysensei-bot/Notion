import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import { useLenis } from "./hooks/useLenis.js";

import { Loader } from "./components/Loader.jsx";
import { CustomCursor } from "./components/CustomCursor.jsx";
import { AudioPlayer } from "./components/AudioPlayer.jsx";
import { Navbar } from "./components/Navbar.jsx";
import { Marquee } from "./components/Marquee.jsx";
import { Modal } from "./components/Modal.jsx";

import { Hero } from "./components/Hero.jsx";
import { Skills } from "./components/Skills.jsx";
import { Journey } from "./components/Journey.jsx";
import { Milestones } from "./components/Milestones.jsx";
import { Favorites } from "./components/Favorites.jsx";
import { QuizEntry, QuizGame } from "./components/Quiz.jsx";
import { NameSearchEntry, NameSearchModal } from "./components/NameSearch.jsx";
import { AnimeEntry, AnimeGallery } from "./components/AnimeCarousel.jsx";
import { ShreyasChat } from "./components/ShreyasChat.jsx";
import { Contact } from "./components/Contact.jsx";
import { Footer } from "./components/Footer.jsx";

import { MARQUEE_WORDS } from "./data/content.js";

export default function App() {
  const [loading, setLoading] = useState(true);
  const [activeModal, setActiveModal] = useState(null); // 'quiz' | 'search' | 'anime'
  const [animeIndex, setAnimeIndex] = useState(0);

  useLenis();

  const modalOpen = activeModal !== null;
  const close = () => setActiveModal(null);

  return (
    <div className="grain min-h-screen bg-ink">
      <AnimatePresence>
        {loading && <Loader key="loader" onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      <CustomCursor />
      <AudioPlayer />
      <Navbar />

      {/* The whole page scales down + recedes when any modal is open. */}
      <motion.main
        animate={{
          scale: modalOpen ? 0.94 : 1,
          opacity: modalOpen ? 0.5 : 1,
          borderRadius: modalOpen ? 24 : 0,
        }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformOrigin: "center top" }}
        className={`overflow-hidden ${modalOpen ? "pointer-events-none" : ""}`}
        aria-hidden={modalOpen}
      >
        <Hero />
        <Skills />

        <div className="border-y hairline py-5">
          <Marquee words={MARQUEE_WORDS} speed={28} />
        </div>

        <Journey />
        <Milestones />
        <Favorites />

        <QuizEntry onOpen={() => setActiveModal("quiz")} />
        <NameSearchEntry onOpen={() => setActiveModal("search")} />
        <AnimeEntry
          onOpen={(i) => {
            setAnimeIndex(i);
            setActiveModal("anime");
          }}
        />

        <ShreyasChat />
        <Contact />
        <Footer />
      </motion.main>

      {/* ---------------- MODALS ---------------- */}
      <Modal open={activeModal === "quiz"} onClose={close} label="Knowledge quiz">
        <QuizGame onClose={close} />
      </Modal>

      <Modal open={activeModal === "search"} onClose={close} label="Name search">
        <NameSearchModal />
      </Modal>

      <Modal open={activeModal === "anime"} onClose={close} label="Anime gallery">
        <AnimeGallery initialIndex={animeIndex} />
      </Modal>
    </div>
  );
}
