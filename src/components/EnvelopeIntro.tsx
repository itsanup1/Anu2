import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { anuWorldConfig } from '../config/anuWorldConfig';
import { TinyPressedFlower } from './BotanicalDetails';

interface EnvelopeIntroProps {
  onOpenComplete: () => void;
}

export const EnvelopeIntro: React.FC<EnvelopeIntroProps> = ({
  onOpenComplete,
}) => {
  const [stage, setStage] = useState<'sealed' | 'breaking' | 'opening' | 'done'>('sealed');
  const shouldReduceMotion = useReducedMotion();
  const { envelope } = anuWorldConfig;

  const handleOpen = () => {
    if (stage !== 'sealed') return;

    if (shouldReduceMotion) {
      setStage('done');
      onOpenComplete();
      return;
    }

    setStage('breaking');
    window.setTimeout(() => {
      setStage('opening');
    }, 450);

    window.setTimeout(() => {
      setStage('done');
      onOpenComplete();
    }, 1750);
  };

  const isSealBroken = stage !== 'sealed';
  const isFlapOpen = stage === 'opening' || stage === 'done';

  return (
    <motion.section
      aria-label="Opening envelope"
      className="paper-grain relative min-h-screen w-full flex flex-col items-center justify-center px-5 py-12 bg-[#F7F0E8] overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: stage === 'done' ? 0 : 1 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Subtle botanical framing */}
      <div className="pointer-events-none absolute top-8 left-8 opacity-45 hidden sm:block">
        <TinyPressedFlower className="w-12 h-auto -rotate-12" />
      </div>
      <div className="pointer-events-none absolute bottom-10 right-10 opacity-45 hidden sm:block">
        <TinyPressedFlower className="w-12 h-auto rotate-12" />
      </div>

      <div className="relative z-10 w-full max-w-xl flex flex-col items-center text-center">
        {/* Editorial Kicker & Intro */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-[11px] uppercase tracking-[0.26em] text-[#80515B]"
        >
          {envelope.kicker}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 font-editorial text-4xl sm:text-5xl md:text-[3.35rem] font-medium text-[#57443F] leading-[1.12]"
        >
          {envelope.headline}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.32 }}
          className="mt-3 text-base sm:text-lg text-[#7C6862] font-light"
        >
          {envelope.subtitle}
        </motion.p>

        {/* Handwritten margin note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.5 }}
          className="mt-3 font-hand text-xl sm:text-2xl text-[#80515B] -rotate-1"
        >
          {envelope.handwrittenNote}
        </motion.p>

        {/* Interactive Cream Envelope */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 sm:mt-12 relative w-full max-w-[380px] sm:max-w-[420px]"
          style={{ perspective: '1200px' }}
        >
          <button
            type="button"
            onClick={handleOpen}
            disabled={stage !== 'sealed'}
            aria-label={envelope.actionLabel}
            className="group relative w-full aspect-[4/2.75] block cursor-pointer focus-visible:outline-2 focus-visible:outline-[#80515B] rounded-[4px] transition-transform duration-500 ease-out hover:-translate-y-1 disabled:cursor-default"
          >
            {/* Emerging Letter Card inside Envelope */}
            <motion.div
              className="absolute left-[7%] right-[7%] top-[10%] bottom-[12%] bg-[#FFFCF7] border border-[#57443F]/12 rounded-[2px] shadow-sm flex flex-col items-center justify-start pt-6 px-6 z-10"
              initial={false}
              animate={
                isFlapOpen
                  ? { y: -74, opacity: 1 }
                  : { y: 0, opacity: 0.95 }
              }
              transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#C98C91]">
                For Anu
              </span>
              <p className="mt-2 font-editorial italic text-lg sm:text-xl text-[#57443F]">
                Anu, I wish I had handled last night differently...
              </p>
              <div className="mt-3 w-16 h-px bg-[#57443F]/15" />
            </motion.div>

            {/* Envelope Back */}
            <div
              className="absolute inset-0 rounded-[4px] bg-[#EFE5D8] border border-[#57443F]/14"
              style={{ boxShadow: 'var(--shadow-envelope)' }}
            />

            {/* Envelope Front Pocket Flaps */}
            <svg
              viewBox="0 0 420 288"
              fill="none"
              aria-hidden="true"
              className="absolute inset-0 w-full h-full z-20 pointer-events-none"
            >
              {/* Left & Right inner fold */}
              <path
                d="M1 2L210 156L1 286V2Z"
                fill="#F7F0E8"
                stroke="#57443F"
                strokeOpacity="0.1"
              />
              <path
                d="M419 2L210 156L419 286V2Z"
                fill="#F4EBE0"
                stroke="#57443F"
                strokeOpacity="0.1"
              />
              {/* Bottom flap */}
              <path
                d="M2 287L184 148C199 136 221 136 236 148L418 287H2Z"
                fill="#FFFCF7"
                stroke="#57443F"
                strokeOpacity="0.13"
              />
              {/* Subtle recipient line on front */}
              <line
                x1="150"
                y1="238"
                x2="270"
                y2="238"
                stroke="#57443F"
                strokeOpacity="0.16"
                strokeWidth="0.9"
              />
            </svg>

            {/* Addressee handwritten on pocket */}
            <span className="pointer-events-none absolute bottom-6 inset-x-0 text-center z-20 font-hand text-lg text-[#7C6862]">
              Anu ♡
            </span>

            {/* Top Hinged Flap */}
            <motion.div
              className="absolute inset-x-0 top-0 h-[58%] origin-top z-30 pointer-events-none"
              style={{ transformStyle: 'preserve-3d' }}
              initial={false}
              animate={{
                rotateX: isFlapOpen ? -168 : 0,
                zIndex: isFlapOpen ? 5 : 30,
              }}
              transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
            >
              <svg
                viewBox="0 0 420 168"
                fill="none"
                aria-hidden="true"
                className="w-full h-full drop-shadow-sm"
              >
                <path
                  d="M1 1H419L234 150C220 161 200 161 186 150L1 1Z"
                  fill="#FFFCF7"
                  stroke="#57443F"
                  strokeOpacity="0.15"
                />
              </svg>
            </motion.div>

            {/* Dusty Rose Wax Seal */}
            <div className="absolute left-1/2 top-[53%] -translate-x-1/2 -translate-y-1/2 z-40 pointer-events-none">
              <AnimatePresence>
                {!isSealBroken ? (
                  <motion.div
                    key="intact-seal"
                    className="relative w-16 h-16 sm:w-[70px] sm:h-[70px] flex items-center justify-center transition-transform duration-300 group-hover:scale-105"
                    exit={{ opacity: 0, scale: 1.08 }}
                    transition={{ duration: 0.25 }}
                  >
                    <svg viewBox="0 0 80 80" className="w-full h-full drop-shadow-md">
                      <defs>
                        <radialGradient id="waxGrad" cx="38%" cy="32%" r="68%">
                          <stop offset="0%" stopColor="#D99FA4" />
                          <stop offset="55%" stopColor="#C98C91" />
                          <stop offset="100%" stopColor="#9A6067" />
                        </radialGradient>
                      </defs>
                      {/* Organic wax edges */}
                      <path
                        d="M40 5C48 4 56 8 62 13C68 18 74 26 74 36C75 45 72 54 66 61C60 68 51 74 41 74C31 75 21 71 14 64C7 57 5 47 6 37C6 27 11 18 18 12C25 7 32 5 40 5Z"
                        fill="url(#waxGrad)"
                      />
                      <circle
                        cx="40"
                        cy="40"
                        r="24"
                        fill="none"
                        stroke="#80515B"
                        strokeOpacity="0.45"
                        strokeWidth="1.2"
                      />
                      <circle
                        cx="40"
                        cy="40"
                        r="21"
                        fill="none"
                        stroke="#F7F0E8"
                        strokeOpacity="0.3"
                        strokeWidth="0.7"
                      />
                      <text
                        x="40"
                        y="47"
                        textAnchor="middle"
                        fill="#FFFCF7"
                        fillOpacity="0.92"
                        fontFamily="Cormorant Garamond, Georgia, serif"
                        fontSize="24"
                        fontStyle="italic"
                      >
                        A
                      </text>
                    </svg>
                  </motion.div>
                ) : (
                  <motion.div
                    key="broken-seal"
                    className="relative w-16 h-16 sm:w-[70px] sm:h-[70px]"
                    initial={{ opacity: 1 }}
                    animate={{ opacity: 0 }}
                    transition={{ duration: 0.65, delay: 0.15 }}
                  >
                    {/* Left wax fragment */}
                    <motion.svg
                      viewBox="0 0 80 80"
                      className="absolute inset-0 w-full h-full"
                      initial={{ x: 0, rotate: 0 }}
                      animate={{ x: -12, y: 6, rotate: -14 }}
                      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <path
                        d="M40 5C32 5 25 7 18 12C11 18 6 27 6 37C5 47 7 57 14 64C21 71 31 75 41 74L37 48L43 31L40 5Z"
                        fill="#C98C91"
                      />
                    </motion.svg>
                    {/* Right wax fragment */}
                    <motion.svg
                      viewBox="0 0 80 80"
                      className="absolute inset-0 w-full h-full"
                      initial={{ x: 0, rotate: 0 }}
                      animate={{ x: 12, y: 8, rotate: 16 }}
                      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <path
                        d="M40 5C48 4 56 8 62 13C68 18 74 26 74 36C75 45 72 54 66 61C60 68 51 74 41 74L37 48L43 31L40 5Z"
                        fill="#B97B81"
                      />
                    </motion.svg>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </button>
        </motion.div>

        {/* Subtle interactive prompt below */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-8 flex flex-col items-center gap-2"
        >
          <button
            type="button"
            onClick={handleOpen}
            disabled={stage !== 'sealed'}
            className="text-xs uppercase tracking-[0.22em] text-[#80515B] hover:text-[#57443F] transition-colors py-2 px-4 cursor-pointer disabled:opacity-50"
          >
            {stage === 'sealed' ? envelope.actionLabel : 'Opening…'}
          </button>
        </motion.div>
      </div>
    </motion.section>
  );
};
