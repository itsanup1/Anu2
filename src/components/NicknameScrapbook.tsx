import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { anuWorldConfig, type NicknameEntry } from '../config/anuWorldConfig';
import { BunnyIllustration } from './BunnyIllustration';
import { TinyPressedFlower } from './BotanicalDetails';
import { SectionHeader } from './SectionHeader';

const ACCENT_BG: Record<NicknameEntry['accent'], string> = {
  paper: 'bg-[#FFFCF7]',
  ivory: 'bg-[#F7F0E8]',
  blush: 'bg-[#F6E4E2]',
  sage: 'bg-[#EEF1E8]',
};

const STYLE_CLASSES: Record<NicknameEntry['style'], string> = {
  card: 'border border-[#57443F]/14 rounded-[2px] shadow-[var(--shadow-polaroid)]',
  note: 'border border-[#57443F]/12 rounded-[2px] shadow-sm',
  stamp:
    'border-2 border-dotted border-[#C98C91]/70 rounded-[3px] shadow-sm',
  ticket:
    'border-y border-x-2 border-dashed border-[#80515B]/28 rounded-[4px] shadow-sm',
  sticker:
    'border border-[#C98C91]/45 rounded-xl shadow-[var(--shadow-polaroid)]',
};

export const NicknameScrapbook: React.FC = () => {
  const { scrapbook } = anuWorldConfig;
  const [selectedId, setSelectedId] = useState<string>('patlinbai');

  return (
    <section
      id="nicknames"
      aria-labelledby="nicknames-heading"
      className="relative py-20 sm:py-28 px-5 sm:px-8 bg-[#EFE5D8]/50 border-y border-[#57443F]/8 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHeader
            number={scrapbook.sectionNumber}
            label={scrapbook.sectionLabel}
            title={scrapbook.title}
            subtitle={scrapbook.subtitle}
            headingId="nicknames-heading"
          />

          <BunnyIllustration
            pose="delivering"
            caption={scrapbook.bunnyNote}
            className="self-start md:self-end"
          />
        </div>

        {/* Nicknames Tactile Scrapbook Table */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 sm:gap-8 items-stretch">
          {scrapbook.nicknames.map((entry, idx) => {
            const isSelected = selectedId === entry.id;
            const useSageTape = idx % 3 === 1;

            return (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.65,
                  delay: Math.min(idx * 0.05, 0.3),
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ rotate: `${entry.rotation}deg` }}
                className="relative flex"
              >
                {/* Washi Tape Accent */}
                <span
                  aria-hidden="true"
                  className={`absolute -top-2.5 left-1/2 -translate-x-1/2 w-14 h-4 z-10 ${
                    useSageTape ? 'washi-tape-sage' : 'washi-tape'
                  }`}
                />

                <button
                  type="button"
                  onClick={() => setSelectedId(entry.id)}
                  aria-pressed={isSelected}
                  className={`relative w-full text-left p-6 sm:p-7 transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                    ACCENT_BG[entry.accent]
                  } ${STYLE_CLASSES[entry.style]} ${
                    isSelected
                      ? 'ring-1 ring-[#80515B]/55 -translate-y-1'
                      : 'hover:-translate-y-0.5'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#C98C91]">
                      #{String(idx + 1).padStart(2, '0')}
                    </span>
                    {entry.isSpecial && (
                      <span className="font-hand text-sm text-[#80515B] px-2 py-0.5 border border-[#C98C91]/40 rounded-full bg-[#FFFCF7]">
                        her favourite
                      </span>
                    )}
                  </div>

                  <p className="mt-4 font-editorial text-3xl sm:text-[2.1rem] text-[#57443F] leading-tight">
                    {entry.name}
                  </p>

                  <p className="mt-3 font-hand text-xl text-[#7C6862] leading-snug">
                    {entry.annotation}
                  </p>
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* Inside Jokes & Peeking Bunny Editorial Note */}
        <div className="mt-16 sm:mt-20 relative">
          {/* Bunny peeking out from behind the paper note */}
          <div className="flex justify-end pr-6 sm:pr-14 -mb-3 relative z-0">
            <BunnyIllustration pose="peeking" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="paper-sheet paper-grain relative z-10 rounded-[3px] p-7 sm:p-11 overflow-hidden"
          >
            <div className="pointer-events-none absolute -bottom-2 -right-2 opacity-40">
              <TinyPressedFlower className="w-16 h-auto rotate-12" />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pb-5 border-b border-[#57443F]/10">
              <span className="text-xs uppercase tracking-[0.22em] text-[#80515B]">
                Little Margin Notes & Inside Jokes
              </span>
              <span className="font-hand text-lg text-[#7C6862]">
                things that always make me smile
              </span>
            </div>

            <div className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-7">
              {scrapbook.insideJokes.map((joke) => (
                <div
                  key={joke.id}
                  className="relative pl-5 border-l border-[#C98C91]/55"
                >
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#C98C91]">
                    {joke.tag}
                  </span>
                  <h3 className="mt-1 font-editorial text-2xl text-[#57443F]">
                    {joke.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#7C6862] leading-relaxed">
                    {joke.note}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
