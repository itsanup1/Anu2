import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { anuWorldConfig } from '../config/anuWorldConfig';
import { SectionHeader } from './SectionHeader';

interface RoseSpec {
  id: number;
  cx: number;
  cy: number;
  stemEndX: number;
  stemEndY: number;
  ctrlX: number;
  ctrlY: number;
  scale: number;
  rotate: number;
  delay: number;
}

const ROSES: RoseSpec[] = [
  { id: 0, cx: 145, cy: 132, stemEndX: 204, stemEndY: 342, ctrlX: 160, ctrlY: 230, scale: 0.9, rotate: -18, delay: 0.05 },
  { id: 1, cx: 275, cy: 134, stemEndX: 216, stemEndY: 342, ctrlX: 258, ctrlY: 230, scale: 0.88, rotate: 18, delay: 0.16 },
  { id: 2, cx: 178, cy: 96, stemEndX: 207, stemEndY: 342, ctrlX: 186, ctrlY: 215, scale: 0.96, rotate: -8, delay: 0.24 },
  { id: 3, cx: 244, cy: 98, stemEndX: 213, stemEndY: 342, ctrlX: 234, ctrlY: 215, scale: 0.95, rotate: 9, delay: 0.32 },
  { id: 4, cx: 210, cy: 118, stemEndX: 210, stemEndY: 342, ctrlX: 210, ctrlY: 220, scale: 1.08, rotate: 0, delay: 0.4 },
];

interface SingleRoseProps {
  rose: RoseSpec;
  isBloomed: boolean;
  onClick: () => void;
}

const SingleRose: React.FC<SingleRoseProps> = ({ rose, isBloomed, onClick }) => {
  return (
    <g
      transform={`translate(${rose.cx}, ${rose.cy}) rotate(${rose.rotate}) scale(${rose.scale})`}
      onClick={onClick}
      className="cursor-pointer"
      role="button"
      tabIndex={0}
      aria-label={isBloomed ? `Bloomed pink rose ${rose.id + 1}` : `Tap to bloom rosebud ${rose.id + 1}`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
    >
      {/* Invisible hit area for easy tapping */}
      <circle cx="0" cy="-6" r="34" fill="transparent" />

      {/* Calyx / green sepals beneath bud/bloom */}
      <path
        d="M-8 16C-14 8 -14 -2 -9 -8C-5 -1 -3 7 -2 14Z"
        fill="#7B856D"
        fillOpacity="0.88"
      />
      <path
        d="M8 16C14 8 14 -2 9 -8C5 -1 3 7 2 14Z"
        fill="#7B856D"
        fillOpacity="0.88"
      />
      <path
        d="M-4 17C0 10 0 10 4 17Z"
        fill="#667059"
      />

      {/* Outer guard petals — expand gracefully on bloom */}
      <motion.g
        initial={false}
        animate={{
          scale: isBloomed ? 1 : 0.42,
          opacity: isBloomed ? 1 : 0,
        }}
        transition={{
          duration: 1.05,
          delay: isBloomed ? rose.delay : 0,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <path
          d="M0 -34C-16 -34 -31 -20 -29 -2C-27 14 -14 22 0 22C14 22 27 14 29 -2C31 -20 16 -34 0 -34Z"
          fill="#F4D8D5"
          stroke="#C98C91"
          strokeWidth="0.8"
        />
        <path
          d="M-28 -10C-34 2 -24 18 -8 21C-14 10 -15 -4 -12 -16C-20 -18 -25 -15 -28 -10Z"
          fill="#ECC5C1"
          stroke="#C98C91"
          strokeWidth="0.7"
        />
        <path
          d="M28 -10C34 2 24 18 8 21C14 10 15 -4 12 -16C20 -18 25 -15 28 -10Z"
          fill="#E8BCB8"
          stroke="#C98C91"
          strokeWidth="0.7"
        />
      </motion.g>

      {/* Mid-layer petals */}
      <motion.g
        initial={false}
        animate={{
          scale: isBloomed ? 1 : 0.65,
          y: isBloomed ? 0 : 4,
        }}
        transition={{
          duration: 0.95,
          delay: isBloomed ? rose.delay + 0.08 : 0,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {/* Left mid petal */}
        <motion.path
          d="M-2 16C-18 14 -24 0 -17 -14C-10 -24 2 -22 6 -12C1 0 0 9 -2 16Z"
          fill="#E5B3B0"
          stroke="#B97B81"
          strokeWidth="0.7"
          style={{ transformOrigin: '0px 12px' }}
          animate={{ rotate: isBloomed ? -6 : 12 }}
          transition={{ duration: 0.9, delay: rose.delay }}
        />
        {/* Right mid petal */}
        <motion.path
          d="M2 16C18 14 24 0 17 -14C10 -24 -2 -22 -6 -12C-1 0 0 9 2 16Z"
          fill="#DEA5A2"
          stroke="#B97B81"
          strokeWidth="0.7"
          style={{ transformOrigin: '0px 12px' }}
          animate={{ rotate: isBloomed ? 6 : -12 }}
          transition={{ duration: 0.9, delay: rose.delay }}
        />
      </motion.g>

      {/* Tight inner bud / center spiral */}
      <motion.g
        initial={false}
        animate={{
          scale: isBloomed ? 1.05 : 0.92,
          y: isBloomed ? -1 : 2,
        }}
        transition={{
          duration: 0.9,
          delay: isBloomed ? rose.delay + 0.14 : 0,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <path
          d="M0 -20C-9 -20 -13 -9 -11 2C-9 11 -4 15 0 15C4 15 9 11 11 2C13 -9 9 -20 0 -20Z"
          fill="#D4959A"
          stroke="#A86970"
          strokeWidth="0.75"
        />
        <path
          d="M-6 -10C-3 -16 5 -16 7 -9C8 -3 4 4 -1 4C-5 4 -8 -2 -6 -10Z"
          fill="#C27D84"
        />
        <path
          d="M-3 -9C0 -13 4 -12 4 -7C4 -3 0 -1 -3 -4"
          fill="none"
          stroke="#80515B"
          strokeOpacity="0.6"
          strokeWidth="0.9"
          strokeLinecap="round"
        />
      </motion.g>
    </g>
  );
};

interface FallingPetal {
  id: number;
  left: string;
  delay: number;
  duration: number;
  driftX: number;
  rotate: number;
  size: number;
}

export const RoseBouquet: React.FC = () => {
  const [bloomedIds, setBloomedIds] = useState<number[]>([]);
  const [petalBurstKey, setPetalBurstKey] = useState<number>(0);
  const shouldReduceMotion = useReducedMotion();
  const { bouquet } = anuWorldConfig;

  const allBloomed = bloomedIds.length === ROSES.length;
  const anyBloomed = bloomedIds.length > 0;

  const petals = useMemo<FallingPetal[]>(() => {
    return Array.from({ length: anuWorldConfig.animation.petalFallCount }, (_, i) => ({
      id: i,
      left: `${12 + ((i * 37) % 76)}%`,
      delay: (i % 7) * 0.24,
      duration: 3.4 + (i % 4) * 0.65,
      driftX: ((i % 2 === 0 ? 1 : -1) * (18 + (i % 5) * 10)),
      rotate: (i % 2 === 0 ? 1 : -1) * (90 + (i % 4) * 35),
      size: 12 + (i % 4) * 3,
    }));
  }, []);

  const handleBloomAll = () => {
    if (allBloomed) return;
    setBloomedIds(ROSES.map((r) => r.id));
    setPetalBurstKey((k) => k + 1);
  };

  const handleSingleRose = (id: number) => {
    if (bloomedIds.includes(id)) return;
    const next = [...bloomedIds, id];
    setBloomedIds(next);
    if (next.length === ROSES.length) {
      setPetalBurstKey((k) => k + 1);
    }
  };

  return (
    <section
      id="bouquet"
      aria-labelledby="bouquet-heading"
      className="relative py-20 sm:py-28 px-5 sm:px-8 overflow-hidden bg-[#EFE5D8]/45 border-y border-[#57443F]/8"
    >
      {/* Gentle falling petals on bloom */}
      {!shouldReduceMotion && petalBurstKey > 0 && (
        <div
          key={petalBurstKey}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden z-20"
        >
          {petals.map((petal) => (
            <motion.svg
              key={petal.id}
              viewBox="0 0 24 30"
              style={{ left: petal.left, width: petal.size }}
              className="absolute -top-8 h-auto"
              initial={{ y: -20, x: 0, opacity: 0, rotate: 0 }}
              animate={{
                y: 640,
                x: petal.driftX,
                opacity: [0, 0.78, 0.7, 0],
                rotate: petal.rotate,
              }}
              transition={{
                duration: petal.duration,
                delay: petal.delay,
                ease: 'easeOut',
              }}
            >
              <path
                d="M12 2C18 6 22 14 19 22C17 27 12 28 12 28C12 28 5 26 4 20C3 12 7 5 12 2Z"
                fill="#E8C4C0"
                fillOpacity="0.88"
                stroke="#C98C91"
                strokeWidth="0.6"
              />
            </motion.svg>
          ))}
        </div>
      )}

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Editorial Intro & Controls */}
          <div className="lg:col-span-5">
            <SectionHeader
              number={bouquet.sectionNumber}
              label={bouquet.sectionLabel}
              title={bouquet.title}
              subtitle={bouquet.subtitle}
              headingId="bouquet-heading"
            />

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={handleBloomAll}
                disabled={allBloomed}
                className="inline-flex items-center gap-3 px-6 py-3 rounded-full border border-[#80515B]/35 bg-[#FFFCF7] text-sm tracking-wide text-[#57443F] shadow-sm transition-all duration-300 hover:border-[#80515B] hover:bg-[#F7F0E8] disabled:opacity-60 disabled:cursor-default cursor-pointer"
              >
                <span
                  className={`w-2 h-2 rounded-full transition-colors duration-500 ${
                    allBloomed ? 'bg-[#A4AD96]' : 'bg-[#C98C91]'
                  }`}
                />
                <span>
                  {allBloomed
                    ? 'In full bloom'
                    : anyBloomed
                      ? 'Bloom the rest'
                      : bouquet.budPrompt}
                </span>
              </button>

              {!allBloomed && (
                <span className="font-hand text-lg text-[#7C6862]">
                  or tap each bud gently
                </span>
              )}
            </div>

            {/* Handwritten bouquet message appears once bloomed */}
            <AnimatePresence>
              {allBloomed && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-9 pt-7 border-t border-[#57443F]/12"
                >
                  <p className="font-hand text-3xl sm:text-4xl text-[#80515B]">
                    “{bouquet.bloomedMessage}”
                  </p>
                  <p className="mt-2 text-sm text-[#7C6862]">
                    Five soft pink roses, wrapped slowly and tied without hurry.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Column: Botanical Bouquet Illustration */}
          <div className="lg:col-span-7 relative flex flex-col items-center">
            {/* Scattered tiny handwritten annotations */}
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="hidden sm:block absolute top-4 left-2 md:left-6 font-hand text-lg text-[#80515B] -rotate-6"
            >
              {bouquet.annotations[0]}
            </motion.span>
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="hidden sm:block absolute top-16 right-2 md:right-6 font-hand text-lg text-[#7C6862] rotate-3"
            >
              {bouquet.annotations[1]}
            </motion.span>
            <motion.span
              animate={{ opacity: allBloomed ? 1 : 0.4 }}
              transition={{ duration: 0.7 }}
              className="hidden sm:block absolute bottom-8 right-6 md:right-10 font-hand text-xl text-[#80515B] -rotate-3"
            >
              {bouquet.annotations[2]}
            </motion.span>

            <div className="w-full max-w-[440px] relative">
              <svg
                viewBox="0 0 420 430"
                fill="none"
                className="w-full h-auto drop-shadow-[0_18px_36px_rgba(87,68,63,0.1)]"
                aria-label="Interactive pink rose bouquet"
              >
                {/* Soft aura behind bouquet */}
                <motion.circle
                  cx="210"
                  cy="175"
                  r="142"
                  fill="#E8C4C0"
                  animate={{
                    fillOpacity: allBloomed ? 0.22 : 0.1,
                    scale: allBloomed ? 1.04 : 0.96,
                  }}
                  transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                />

                {/* Back kraft/ivory wrapping paper cone (appears as bouquet assembles) */}
                <motion.g
                  initial={false}
                  animate={{
                    opacity: anyBloomed ? 1 : 0.22,
                    y: allBloomed ? 0 : 12,
                  }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                >
                  <path
                    d="M96 168L210 388L324 168L252 146L210 158L168 146L96 168Z"
                    fill="#F3E7D8"
                    stroke="#57443F"
                    strokeOpacity="0.16"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M112 174L210 380L308 174"
                    fill="#FFFCF7"
                    fillOpacity="0.55"
                  />
                </motion.g>

                {/* Eucalyptus & botanical foliage sprigs */}
                <g opacity="0.88">
                  <path
                    d="M210 320C170 250 132 180 108 122"
                    stroke="#7B856D"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                  />
                  <ellipse cx="128" cy="164" rx="11" ry="6" transform="rotate(-35 128 164)" fill="#A4AD96" fillOpacity="0.45" stroke="#7B856D" strokeWidth="0.9" />
                  <ellipse cx="116" cy="140" rx="9" ry="5" transform="rotate(-48 116 140)" fill="#A4AD96" fillOpacity="0.42" stroke="#7B856D" strokeWidth="0.9" />
                  <ellipse cx="144" cy="192" rx="12" ry="6.5" transform="rotate(-24 144 192)" fill="#A4AD96" fillOpacity="0.4" stroke="#7B856D" strokeWidth="0.9" />

                  <path
                    d="M210 320C250 250 288 180 312 122"
                    stroke="#7B856D"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                  />
                  <ellipse cx="292" cy="164" rx="11" ry="6" transform="rotate(35 292 164)" fill="#A4AD96" fillOpacity="0.45" stroke="#7B856D" strokeWidth="0.9" />
                  <ellipse cx="304" cy="140" rx="9" ry="5" transform="rotate(48 304 140)" fill="#A4AD96" fillOpacity="0.42" stroke="#7B856D" strokeWidth="0.9" />
                  <ellipse cx="276" cy="192" rx="12" ry="6.5" transform="rotate(24 276 192)" fill="#A4AD96" fillOpacity="0.4" stroke="#7B856D" strokeWidth="0.9" />

                  {/* Delicate baby's breath dots */}
                  {[
                    [138, 102],
                    [152, 86],
                    [278, 96],
                    [265, 82],
                    [208, 72],
                    [226, 78],
                  ].map(([bx, by], idx) => (
                    <motion.circle
                      key={idx}
                      cx={bx}
                      cy={by}
                      r="3"
                      fill="#FFFCF7"
                      stroke="#C98C91"
                      strokeOpacity="0.45"
                      strokeWidth="0.8"
                      animate={{ opacity: anyBloomed ? 0.95 : 0.35 }}
                      transition={{ duration: 0.7, delay: idx * 0.06 }}
                    />
                  ))}
                </g>

                {/* Stems & Rose Leaves */}
                {ROSES.map((rose) => (
                  <g key={`stem-${rose.id}`}>
                    <path
                      d={`M${rose.cx} ${rose.cy + 14} Q${rose.ctrlX} ${rose.ctrlY} ${rose.stemEndX} ${rose.stemEndY}`}
                      stroke="#6E7A60"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                    {/* Botanical leaf along each stem */}
                    <path
                      d={`M${rose.ctrlX} ${rose.ctrlY - 12} C${rose.ctrlX - 18} ${rose.ctrlY - 22} ${rose.ctrlX - 24} ${rose.ctrlY - 6} ${rose.ctrlX - 4} ${rose.ctrlY - 2}Z`}
                      fill="#A4AD96"
                      fillOpacity="0.58"
                      stroke="#6E7A60"
                      strokeWidth="0.9"
                    />
                  </g>
                ))}

                {/* The 5 Pink Roses (rendered back-to-front by order) */}
                {ROSES.map((rose) => (
                  <SingleRose
                    key={rose.id}
                    rose={rose}
                    isBloomed={bloomedIds.includes(rose.id)}
                    onClick={() => handleSingleRose(rose.id)}
                  />
                ))}

                {/* Front Wrapping Paper Fold */}
                <motion.g
                  initial={false}
                  animate={{
                    opacity: anyBloomed ? 1 : 0.25,
                    y: allBloomed ? 0 : 12,
                  }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                >
                  <path
                    d="M116 202L210 388L304 202C264 220 236 226 210 226C184 226 156 220 116 202Z"
                    fill="#FFFCF7"
                    fillOpacity="0.94"
                    stroke="#57443F"
                    strokeOpacity="0.16"
                    strokeWidth="1.2"
                  />
                  {/* Subtle inner fold crease */}
                  <path
                    d="M210 226L210 386"
                    stroke="#57443F"
                    strokeOpacity="0.08"
                    strokeWidth="1"
                  />
                </motion.g>

                {/* Dusty Rose Satin Ribbon & Bow */}
                <motion.g
                  initial={false}
                  animate={{
                    opacity: allBloomed ? 1 : 0.32,
                    scale: allBloomed ? 1 : 0.92,
                  }}
                  transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: '210px 286px' }}
                >
                  {/* Ribbon band around waist */}
                  <path
                    d="M162 280C188 290 232 290 258 280L254 292C230 301 190 301 166 292Z"
                    fill="#C98C91"
                    stroke="#80515B"
                    strokeOpacity="0.35"
                    strokeWidth="0.9"
                  />
                  {/* Left bow loop */}
                  <path
                    d="M208 288C186 270 164 274 166 290C168 304 190 302 208 291Z"
                    fill="#D89EA3"
                    stroke="#80515B"
                    strokeOpacity="0.4"
                    strokeWidth="0.9"
                  />
                  {/* Right bow loop */}
                  <path
                    d="M212 288C234 270 256 274 254 290C252 304 230 302 212 291Z"
                    fill="#C98C91"
                    stroke="#80515B"
                    strokeOpacity="0.4"
                    strokeWidth="0.9"
                  />
                  {/* Flowing ribbon tails */}
                  <path
                    d="M206 292C196 318 184 338 176 356L187 352L194 360C200 338 206 314 210 294Z"
                    fill="#C98C91"
                    stroke="#80515B"
                    strokeOpacity="0.35"
                    strokeWidth="0.8"
                  />
                  <path
                    d="M214 292C224 318 236 338 244 356L233 352L226 360C220 338 214 314 210 294Z"
                    fill="#D89EA3"
                    stroke="#80515B"
                    strokeOpacity="0.35"
                    strokeWidth="0.8"
                  />
                  {/* Center knot */}
                  <ellipse
                    cx="210"
                    cy="289"
                    rx="7"
                    ry="6"
                    fill="#B97B81"
                    stroke="#80515B"
                    strokeOpacity="0.45"
                    strokeWidth="0.9"
                  />
                </motion.g>
              </svg>

              {/* Mobile annotation caption */}
              <div className="sm:hidden flex justify-between px-4 -mt-3 font-hand text-base text-[#80515B]">
                <span>{bouquet.annotations[0]}</span>
                <span>{bouquet.annotations[2]}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
