import React from 'react';
import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { anuWorldConfig } from '../config/anuWorldConfig';
import { BotanicalSprigDivider, TinyPressedFlower } from './BotanicalDetails';
import { BunnyIllustration } from './BunnyIllustration';

interface FinalNoteProps {
  onRevisitEnvelope: () => void;
}

export const FinalNote: React.FC<FinalNoteProps> = ({ onRevisitEnvelope }) => {
  const { finalNote } = anuWorldConfig;

  return (
    <footer
      id="final-note"
      aria-labelledby="final-note-heading"
      className="relative py-24 sm:py-32 px-5 sm:px-8 bg-[#EFE5D8]/40 border-t border-[#57443F]/8"
    >
      <div className="max-w-2xl mx-auto text-center">
        {/* Top Botanical Divider */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center"
        >
          <BotanicalSprigDivider className="w-52 h-auto" />
        </motion.div>

        <span className="mt-6 inline-block text-[11px] uppercase tracking-[0.24em] text-[#80515B]">
          {finalNote.sectionNumber} — {finalNote.sectionLabel}
        </span>

        {/* Handwritten & Editorial Closing Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="paper-sheet paper-grain relative mt-8 rounded-[3px] px-7 py-12 sm:px-14 sm:py-16 overflow-hidden"
        >
          <div className="pointer-events-none absolute top-4 right-5 opacity-55">
            <TinyPressedFlower className="w-12 h-auto rotate-12" />
          </div>
          <div className="pointer-events-none absolute bottom-4 left-5 opacity-55">
            <TinyPressedFlower className="w-11 h-auto -rotate-12" />
          </div>

          <div className="relative z-10">
            <h2
              id="final-note-heading"
              className="font-editorial italic text-2xl sm:text-3xl text-[#80515B]"
            >
              {finalNote.lines[0]}
            </h2>

            <div className="mt-6 space-y-4 text-[15.5px] sm:text-base text-[#57443F] leading-[1.85] max-w-lg mx-auto">
              {finalNote.lines.slice(1).map((line, i) => (
                <p
                  key={i}
                  className={
                    i === finalNote.lines.length - 2
                      ? 'pt-2 font-editorial text-2xl text-[#57443F]'
                      : ''
                  }
                >
                  {line}
                </p>
              ))}
            </div>

            <p className="mt-6 font-hand text-3xl sm:text-4xl text-[#80515B]">
              {finalNote.closing}
            </p>

            {/* Little bunny holding a pink flower */}
            <div className="mt-8 flex justify-center">
              <BunnyIllustration pose="flower" />
            </div>
          </div>
        </motion.div>

        {/* Quiet Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="mt-12 flex flex-col items-center gap-4"
        >
          <p className="font-hand text-lg text-[#7C6862]">
            {finalNote.footnote}
          </p>

          <button
            type="button"
            onClick={onRevisitEnvelope}
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#7C6862] hover:text-[#80515B] transition-colors py-1.5 px-3 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Revisit the envelope
          </button>
        </motion.div>
      </div>
    </footer>
  );
};
