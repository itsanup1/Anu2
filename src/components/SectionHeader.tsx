import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeaderProps {
  number: string;
  label: string;
  title?: string;
  subtitle?: string;
  align?: 'left' | 'center';
  headingId?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  number,
  label,
  title,
  subtitle,
  align = 'left',
  headingId,
}) => {
  const alignmentClass = align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';

  return (
    <motion.header
      className={`flex flex-col max-w-2xl ${alignmentClass}`}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.22em] text-[#80515B]">
        <span className="font-editorial text-sm italic tracking-normal text-[#C98C91]">
          {number}
        </span>
        <span className="w-6 h-px bg-[#C98C91]/60" aria-hidden="true" />
        <span>{label}</span>
      </div>

      {title && (
        <h2
          id={headingId}
          className="mt-4 font-editorial text-3xl sm:text-4xl md:text-[2.75rem] leading-[1.14] text-[#57443F] font-medium"
        >
          {title}
        </h2>
      )}

      {subtitle && (
        <p className="mt-4 text-sm sm:text-base text-[#7C6862] leading-relaxed max-w-xl">
          {subtitle}
        </p>
      )}
    </motion.header>
  );
};
