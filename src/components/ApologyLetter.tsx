import React from 'react';
import { motion } from 'framer-motion';
import { anuWorldConfig } from '../config/anuWorldConfig';
import {
  BotanicalCornerBottomRight,
  BotanicalCornerTopLeft,
} from './BotanicalDetails';
import { BunnyIllustration } from './BunnyIllustration';
import { SectionHeader } from './SectionHeader';

export const ApologyLetter: React.FC = () => {
  const { letter } = anuWorldConfig;

  return (
    <section
      id="the-letter"
      aria-labelledby="letter-heading"
      className="relative py-20 sm:py-28 px-5 sm:px-8"
    >
      <div className="max-w-3xl mx-auto">
        <SectionHeader
          number={letter.sectionNumber}
          label={letter.sectionLabel}
          headingId="letter-heading"
        />

        <div className="mt-10 relative">
          {/* Margin annotation (wide desktop floating notes) */}
          <motion.aside
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="hidden xl:block absolute -left-48 top-16 w-40 text-right"
          >
            <p className="font-hand text-lg text-[#80515B] leading-snug -rotate-2">
              {letter.marginNotes[0].text}
            </p>
            <span className="inline-block mt-1 w-8 h-px bg-[#C98C91]/50" />
          </motion.aside>

          <motion.aside
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="hidden xl:block absolute -right-48 top-1/2 w-40 text-left"
          >
            <p className="font-hand text-lg text-[#7C6862] leading-snug rotate-2">
              {letter.marginNotes[1].text}
            </p>
            <span className="inline-block mt-1 w-8 h-px bg-[#A4AD96]/60" />
          </motion.aside>

          {/* Stationery Sheet */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="paper-sheet paper-grain relative overflow-hidden rounded-[3px] px-7 py-12 sm:px-14 sm:py-16 md:px-20 md:py-20"
          >
            {/* Subtle botanical corner illustrations */}
            <BotanicalCornerTopLeft className="pointer-events-none absolute top-0 left-0 w-28 sm:w-36 h-auto opacity-65" />
            <BotanicalCornerBottomRight className="pointer-events-none absolute bottom-0 right-0 w-28 sm:w-36 h-auto opacity-65" />

            <div className="relative z-10 max-w-xl mx-auto">
              {/* Date & Top Margin */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-6 border-b border-[#57443F]/10">
                <span className="font-hand text-lg text-[#7C6862]">
                  {letter.dateLabel}
                </span>
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#C98C91]">
                  For Anu
                </span>
              </div>

              {/* Heading / Salutation */}
              <h2
                id="letter-heading"
                className="mt-8 font-editorial italic text-3xl sm:text-4xl text-[#57443F] font-medium"
              >
                {letter.salutation}
              </h2>

              {/* Letter Paragraphs */}
              <div className="mt-7 space-y-5 text-[15.5px] sm:text-[16.5px] leading-[1.88] text-[#57443F] font-normal">
                {letter.paragraphs.map((paragraph, index) => {
                  const isMarathiLine = paragraph.startsWith('Mala tujh');
                  const isClosingSoftLine = paragraph.startsWith("I'm really sorry");

                  return (
                    <motion.p
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.5 }}
                      transition={{
                        duration: 0.65,
                        delay: Math.min(index * 0.04, 0.3),
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={
                        isMarathiLine
                          ? 'font-editorial italic text-xl sm:text-[1.4rem] text-[#80515B] py-1 pl-4 border-l border-[#C98C91]/60'
                          : isClosingSoftLine
                            ? 'pt-2 font-medium text-[#80515B]'
                            : ''
                      }
                    >
                      {paragraph}
                    </motion.p>
                  );
                })}
              </div>

              {/* Inline handwritten margin notes for viewports below xl */}
              <div className="xl:hidden mt-7 flex flex-col gap-1.5">
                <p className="font-hand text-lg text-[#80515B] -rotate-1">
                  — {letter.marginNotes[0].text}
                </p>
                <p className="font-hand text-lg text-[#7C6862] rotate-1">
                  — {letter.marginNotes[1].text}
                </p>
              </div>

              {/* Signature & Bunny sitting beside the letter */}
              <div className="mt-12 pt-8 border-t border-[#57443F]/10 flex flex-wrap items-end justify-between gap-6">
                <div>
                  <p className="font-editorial italic text-xl text-[#7C6862]">
                    {letter.signOffIntro}
                  </p>
                  <p className="mt-1 font-hand text-3xl sm:text-4xl text-[#80515B]">
                    {letter.signature}
                  </p>
                </div>

                <BunnyIllustration
                  pose="letter"
                  caption="sitting quietly beside your letter"
                  className="ml-auto"
                />
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
};
