import { useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EnvelopeIntro } from "./components/EnvelopeIntro";
import { ApologyLetter } from "./components/ApologyLetter";
import { RoseBouquet } from "./components/RoseBouquet";
import { PhotoGallery } from "./components/PhotoGallery";
import { NicknameScrapbook } from "./components/NicknameScrapbook";
import { PromiseSection } from "./components/PromiseSection";
import { FinalNote } from "./components/FinalNote";
import { MusicToggle } from "./components/MusicToggle";
import { anuWorldConfig } from "./config/anuWorldConfig";

gsap.registerPlugin(ScrollTrigger);

const NAV_ITEMS = [
  { href: "#the-letter", label: "The Letter" },
  { href: "#bouquet", label: "Bouquet" },
  { href: "#gallery", label: "Gallery" },
  { href: "#nicknames", label: "Scrapbook" },
  { href: "#a-little-promise", label: "Promise" },
];

export function App() {
  const [isOpened, setIsOpened] = useState(false);
  const mainRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isOpened) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let lenis: Lenis | null = null;
    let rafId: number | null = null;

    if (!prefersReduced && anuWorldConfig.animation.enableSmoothScroll) {
      lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });

      const onLenisScroll = () => ScrollTrigger.update();
      lenis.on("scroll", onLenisScroll);

      const raf = (time: number) => {
        lenis?.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);
    }

    const ctx = gsap.context(() => {
      if (progressBarRef.current && mainRef.current && !prefersReduced) {
        gsap.to(progressBarRef.current, {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: mainRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
          },
        });
      }
    }, mainRef);

    return () => {
      ctx.revert();
      if (rafId !== null) cancelAnimationFrame(rafId);
      lenis?.destroy();
    };
  }, [isOpened]);

  const handleOpenComplete = () => {
    setIsOpened(true);
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  const handleRevisitEnvelope = () => {
    setIsOpened(false);
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F7F0E8] text-[#57443F]">
        <AnimatePresence mode="wait">
          {!isOpened ? (
            <EnvelopeIntro
              key="envelope-intro"
              onOpenComplete={handleOpenComplete}
            />
          ) : (
            <motion.div
              key="main-world"
              ref={mainRef}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              {/* Subtle hairline reading progress */}
              <div
                aria-hidden="true"
                className="fixed top-0 left-0 right-0 h-[2px] z-50 bg-[#57443F]/5 pointer-events-none"
              >
                <div
                  ref={progressBarRef}
                  className="h-full bg-[#C98C91] origin-left"
                  style={{ transform: "scaleX(0)" }}
                />
              </div>

              {/* Minimal Editorial Navigation */}
              <header className="sticky top-0 z-30 bg-[#F7F0E8]/92 backdrop-blur-[2px] border-b border-[#57443F]/8">
                <div className="max-w-6xl mx-auto px-5 sm:px-8 h-14 flex items-center justify-between gap-4">
                  <a
                    href="#the-letter"
                    className="font-editorial italic text-xl text-[#57443F] hover:text-[#80515B] transition-colors"
                  >
                    A Little Letter for My Anuu
                  </a>

                  <nav
                    aria-label="Sections"
                    className="hidden md:flex items-center gap-6"
                  >
                    {NAV_ITEMS.map((item) => (
                      <a
                        key={item.href}
                        href={item.href}
                        className="text-xs uppercase tracking-[0.18em] text-[#7C6862] hover:text-[#80515B] transition-colors"
                      >
                        {item.label}
                      </a>
                    ))}
                  </nav>

                  <span className="font-hand text-base text-[#80515B] md:hidden">
                    for Anu ♡
                  </span>
                </div>
              </header>

              <main>
                <ApologyLetter />
                <RoseBouquet />
                <PhotoGallery />
                <NicknameScrapbook />
                <PromiseSection />
              </main>

              <FinalNote onRevisitEnvelope={handleRevisitEnvelope} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Subtle optional ambient melody toggle (never autoplays) */}
        <MusicToggle />
      </div>
    </MotionConfig>
  );
}

export default App;
