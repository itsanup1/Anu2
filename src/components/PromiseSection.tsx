import React from 'react';
import { motion } from 'framer-motion';
import { anuWorldConfig } from '../config/anuWorldConfig';
import { SectionHeader } from './SectionHeader';

export const PromiseSection: React.FC = () => {
  const { promises } = anuWorldConfig;

  return (
    <section
      id="a-little-promise"
      aria-labelledby="promise-heading"
      className="relative py-20 sm:py-28 px-5 sm:px-8"
    >
      <div className="max-w-4xl mx-auto">
        <SectionHeader
          number={promises.sectionNumber}
          label={promises.sectionLabel}
          title={promises.title}
          subtitle={promises.subtitle}
          headingId="promise-heading"
        />

        <div className="mt-12 border-t border-[#57443F]/14">
          {promises.items.map((item, idx) => (
            <motion.div
              key={item.number}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{
                duration: 0.7,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="py-7 sm:py-9 border-b border-[#57443F]/14 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-8 items-baseline"
            >
              <div className="sm:col-span-2 flex items-center gap-3">
                <span className="font-editorial italic text-2xl text-[#C98C91]">
                  {item.number}.
                </span>
              </div>

              <div className="sm:col-span-10">
                <h3 className="font-editorial text-2xl sm:text-[1.85rem] text-[#57443F] leading-snug">
                  {item.statement}
                </h3>
                <p className="mt-2 text-sm sm:text-[15px] text-[#7C6862] leading-relaxed max-w-xl">
                  {item.reflection}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-8 font-hand text-xl sm:text-2xl text-[#80515B]"
        >
          — My own reminders to myself, because you deserve patience and partnership.
        </motion.p>
      </div>
    </section>
  );
};
