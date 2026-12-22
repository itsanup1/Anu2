import React, { useCallback, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryPhoto } from '../config/anuWorldConfig';

interface PhotoLightboxProps {
  photos: GalleryPhoto[];
  activeIndex: number | null;
  failedIds: Record<string, boolean>;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export const PhotoLightbox: React.FC<PhotoLightboxProps> = ({
  photos,
  activeIndex,
  failedIds,
  onClose,
  onNavigate,
}) => {
  const touchStartX = useRef<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const isOpen = activeIndex !== null && photos[activeIndex] !== undefined;
  const currentPhoto = isOpen ? photos[activeIndex] : null;

  const goPrev = useCallback(() => {
    if (activeIndex === null) return;
    onNavigate((activeIndex - 1 + photos.length) % photos.length);
  }, [activeIndex, onNavigate, photos.length]);

  const goNext = useCallback(() => {
    if (activeIndex === null) return;
    onNavigate((activeIndex + 1) % photos.length);
  }, [activeIndex, onNavigate, photos.length]);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft') {
        goPrev();
      } else if (event.key === 'ArrowRight') {
        goNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, goPrev, goNext]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.changedTouches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;

    if (Math.abs(delta) > 48) {
      if (delta > 0) {
        goPrev();
      } else {
        goNext();
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && currentPhoto && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Photograph ${activeIndex + 1} of ${photos.length}: ${currentPhoto.title}`}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#2B211E]/95 text-[#F7F0E8] px-4 py-5 sm:px-8 sm:py-7"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Top Bar: Counter & Close */}
          <div className="flex items-center justify-between gap-4 max-w-6xl w-full mx-auto">
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-[#E8C4C0]">
              <span className="font-editorial italic text-base tracking-normal">
                {String(activeIndex + 1).padStart(2, '0')} /{' '}
                {String(photos.length).padStart(2, '0')}
              </span>
              <span className="w-5 h-px bg-[#E8C4C0]/40" aria-hidden="true" />
              <span className="hidden sm:inline text-[#F7F0E8]/75">
                {currentPhoto.chapter}
              </span>
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close gallery lightbox"
              className="inline-flex items-center gap-2 rounded-full border border-[#F7F0E8]/20 px-3.5 py-2 text-xs uppercase tracking-[0.18em] text-[#F7F0E8]/85 hover:bg-[#F7F0E8]/10 transition-colors cursor-pointer"
            >
              <span className="hidden sm:inline">Close</span>
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Center Image Stage */}
          <div
            className="relative flex-1 flex items-center justify-center my-4 max-w-5xl w-full mx-auto min-h-0"
            onClick={(e) => {
              if (e.target === e.currentTarget) onClose();
            }}
          >
            {/* Previous Button (Desktop) */}
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous photograph"
              className="hidden md:flex items-center justify-center w-11 h-11 rounded-full border border-[#F7F0E8]/20 text-[#F7F0E8]/80 hover:text-[#F7F0E8] hover:border-[#E8C4C0]/60 transition-colors mr-6 shrink-0 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <AnimatePresence mode="wait">
              <motion.figure
                key={currentPhoto.id}
                initial={{ opacity: 0, scale: 0.985, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.985, y: -8 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center max-h-full max-w-full"
              >
                <div className="bg-[#FFFCF7] p-2.5 sm:p-4 rounded-[2px] shadow-2xl max-h-[65vh] sm:max-h-[70vh] flex items-center justify-center">
                  {failedIds[currentPhoto.id] ? (
                    <div className="w-[74vw] sm:w-[420px] aspect-[4/5] max-h-[60vh] bg-[#F7F0E8] border border-dashed border-[#57443F]/25 flex flex-col items-center justify-center text-center p-8 text-[#57443F]">
                      <span className="text-[11px] uppercase tracking-[0.22em] text-[#80515B]">
                        {currentPhoto.title}
                      </span>
                      <p className="mt-3 font-editorial italic text-2xl">
                        Awaiting photograph
                      </p>
                      <p className="mt-2 text-xs text-[#7C6862] max-w-xs">
                        Place <code className="font-mono">{currentPhoto.id}.jpg</code> in{' '}
                        <code className="font-mono">public/images/anu/</code>
                      </p>
                    </div>
                  ) : (
                    <img
                      src={currentPhoto.src}
                      alt={currentPhoto.alt}
                      className="max-h-[60vh] sm:max-h-[64vh] w-auto max-w-full object-contain block"
                    />
                  )}
                </div>

                {/* Caption & Note */}
                <figcaption className="mt-4 text-center max-w-md px-2">
                  <p className="font-editorial text-xl sm:text-2xl text-[#FFFCF7]">
                    {currentPhoto.title}
                  </p>
                  <p className="mt-1 font-hand text-lg text-[#E8C4C0]">
                    {currentPhoto.note}
                  </p>
                </figcaption>
              </motion.figure>
            </AnimatePresence>

            {/* Next Button (Desktop) */}
            <button
              type="button"
              onClick={goNext}
              aria-label="Next photograph"
              className="hidden md:flex items-center justify-center w-11 h-11 rounded-full border border-[#F7F0E8]/20 text-[#F7F0E8]/80 hover:text-[#F7F0E8] hover:border-[#E8C4C0]/60 transition-colors ml-6 shrink-0 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Mobile / Bottom Navigation Controls */}
          <div className="flex items-center justify-center gap-6 md:hidden pb-1">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous photograph"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#F7F0E8]/20 text-xs uppercase tracking-[0.16em] text-[#F7F0E8]"
            >
              <ChevronLeft className="w-4 h-4" />
              Prev
            </button>
            <span className="text-[11px] uppercase tracking-[0.18em] text-[#F7F0E8]/55">
              Swipe
            </span>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next photograph"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#F7F0E8]/20 text-xs uppercase tracking-[0.16em] text-[#F7F0E8]"
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
