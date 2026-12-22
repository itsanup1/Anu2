import React from 'react';
import { motion } from 'framer-motion';

export type BunnyPose = 'flower' | 'peeking' | 'letter' | 'delivering';

interface BunnyIllustrationProps {
  pose: BunnyPose;
  className?: string;
  caption?: string;
}

export const BunnyIllustration: React.FC<BunnyIllustrationProps> = ({
  pose,
  className = '',
  caption,
}) => {
  if (pose === 'peeking') {
    return (
      <motion.div
        className={`inline-flex flex-col items-center select-none ${className}`}
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <svg
          viewBox="0 0 120 92"
          fill="none"
          aria-label="Little bunny peeking from behind a note"
          className="w-24 h-auto"
        >
          {/* Left & Right ears */}
          <ellipse
            cx="44"
            cy="26"
            rx="9"
            ry="23"
            transform="rotate(-10 44 26)"
            fill="#FFFCF7"
            stroke="#57443F"
            strokeWidth="1.4"
          />
          <ellipse
            cx="44"
            cy="27"
            rx="4.2"
            ry="14"
            transform="rotate(-10 44 27)"
            fill="#E8C4C0"
            fillOpacity="0.65"
          />
          <ellipse
            cx="75"
            cy="25"
            rx="9"
            ry="23"
            transform="rotate(11 75 25)"
            fill="#FFFCF7"
            stroke="#57443F"
            strokeWidth="1.4"
          />
          <ellipse
            cx="75"
            cy="26"
            rx="4.2"
            ry="14"
            transform="rotate(11 75 26)"
            fill="#E8C4C0"
            fillOpacity="0.65"
          />
          {/* Head peeking up */}
          <path
            d="M28 74C28 52 41 40 60 40C79 40 92 52 92 74"
            fill="#FFFCF7"
            stroke="#57443F"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          {/* Soft blush cheeks */}
          <ellipse cx="42" cy="64" rx="5.5" ry="3.2" fill="#E8C4C0" fillOpacity="0.7" />
          <ellipse cx="78" cy="64" rx="5.5" ry="3.2" fill="#E8C4C0" fillOpacity="0.7" />
          {/* Gentle eyes */}
          <circle cx="48" cy="57" r="2.2" fill="#57443F" />
          <circle cx="72" cy="57" r="2.2" fill="#57443F" />
          <circle cx="48.7" cy="56.2" r="0.6" fill="#FFFCF7" />
          <circle cx="72.7" cy="56.2" r="0.6" fill="#FFFCF7" />
          {/* Tiny nose */}
          <path
            d="M58 63C58 61.5 62 61.5 62 63C62 64.5 60 65.5 60 65.5C60 65.5 58 64.5 58 63Z"
            fill="#C98C91"
          />
          {/* Tiny paws resting on paper edge */}
          <ellipse
            cx="40"
            cy="75"
            rx="7"
            ry="4.5"
            fill="#FFFCF7"
            stroke="#57443F"
            strokeWidth="1.3"
          />
          <ellipse
            cx="80"
            cy="75"
            rx="7"
            ry="4.5"
            fill="#FFFCF7"
            stroke="#57443F"
            strokeWidth="1.3"
          />
        </svg>
        {caption && (
          <span className="font-hand text-sm text-[#7C6862] -mt-1">{caption}</span>
        )}
      </motion.div>
    );
  }

  if (pose === 'letter') {
    return (
      <motion.div
        className={`inline-flex flex-col items-center select-none ${className}`}
        initial={{ opacity: 0, x: -10 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <svg
          viewBox="0 0 130 130"
          fill="none"
          aria-label="Little bunny sitting beside the letter"
          className="w-24 h-24"
        >
          {/* Ground shadow */}
          <ellipse cx="64" cy="114" rx="30" ry="5" fill="#57443F" fillOpacity="0.08" />
          {/* Tail */}
          <circle
            cx="36"
            cy="96"
            r="7"
            fill="#FFFCF7"
            stroke="#57443F"
            strokeWidth="1.3"
          />
          {/* Body */}
          <path
            d="M40 108C36 90 44 72 62 72C80 72 88 90 84 108C80 112 44 112 40 108Z"
            fill="#FFFCF7"
            stroke="#57443F"
            strokeWidth="1.4"
          />
          {/* Ears */}
          <ellipse
            cx="53"
            cy="30"
            rx="7.5"
            ry="20"
            transform="rotate(-8 53 30)"
            fill="#FFFCF7"
            stroke="#57443F"
            strokeWidth="1.35"
          />
          <ellipse
            cx="53"
            cy="31"
            rx="3.4"
            ry="12"
            transform="rotate(-8 53 31)"
            fill="#E8C4C0"
            fillOpacity="0.65"
          />
          <ellipse
            cx="73"
            cy="29"
            rx="7.5"
            ry="20"
            transform="rotate(9 73 29)"
            fill="#FFFCF7"
            stroke="#57443F"
            strokeWidth="1.35"
          />
          <ellipse
            cx="73"
            cy="30"
            rx="3.4"
            ry="12"
            transform="rotate(9 73 30)"
            fill="#E8C4C0"
            fillOpacity="0.65"
          />
          {/* Head */}
          <ellipse
            cx="63"
            cy="58"
            rx="22"
            ry="19"
            fill="#FFFCF7"
            stroke="#57443F"
            strokeWidth="1.4"
          />
          <ellipse cx="49" cy="62" rx="4.5" ry="2.6" fill="#E8C4C0" fillOpacity="0.7" />
          <ellipse cx="77" cy="62" rx="4.5" ry="2.6" fill="#E8C4C0" fillOpacity="0.7" />
          <circle cx="54" cy="56" r="1.9" fill="#57443F" />
          <circle cx="72" cy="56" r="1.9" fill="#57443F" />
          <path
            d="M61 61C61 59.8 65 59.8 65 61C65 62.2 63 63 63 63C63 63 61 62.2 61 61Z"
            fill="#C98C91"
          />
          <path
            d="M59.5 64.5C61 66 65 66 66.5 64.5"
            stroke="#57443F"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
          {/* Little front paws */}
          <path
            d="M52 84C50 92 54 96 58 95"
            stroke="#57443F"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <path
            d="M73 84C75 92 71 96 67 95"
            stroke="#57443F"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </svg>
        {caption && (
          <span className="font-hand text-sm text-[#7C6862] -mt-1">{caption}</span>
        )}
      </motion.div>
    );
  }

  if (pose === 'delivering') {
    return (
      <motion.div
        className={`inline-flex flex-col items-center select-none ${className}`}
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <svg
          viewBox="0 0 156 132"
          fill="none"
          aria-label="Little bunny delivering a tiny illustrated note"
          className="w-36 h-auto"
        >
          <ellipse cx="76" cy="118" rx="42" ry="6" fill="#57443F" fillOpacity="0.08" />
          {/* Tail */}
          <circle
            cx="36"
            cy="98"
            r="7.5"
            fill="#FFFCF7"
            stroke="#57443F"
            strokeWidth="1.3"
          />
          {/* Body */}
          <path
            d="M42 110C38 92 48 73 66 73C84 73 92 91 88 110C84 114 46 114 42 110Z"
            fill="#FFFCF7"
            stroke="#57443F"
            strokeWidth="1.4"
          />
          {/* Ears */}
          <ellipse
            cx="54"
            cy="28"
            rx="7.5"
            ry="20"
            transform="rotate(-12 54 28)"
            fill="#FFFCF7"
            stroke="#57443F"
            strokeWidth="1.35"
          />
          <ellipse
            cx="54"
            cy="29"
            rx="3.3"
            ry="12"
            transform="rotate(-12 54 29)"
            fill="#E8C4C0"
            fillOpacity="0.65"
          />
          <ellipse
            cx="75"
            cy="27"
            rx="7.5"
            ry="20"
            transform="rotate(8 75 27)"
            fill="#FFFCF7"
            stroke="#57443F"
            strokeWidth="1.35"
          />
          <ellipse
            cx="75"
            cy="28"
            rx="3.3"
            ry="12"
            transform="rotate(8 75 28)"
            fill="#E8C4C0"
            fillOpacity="0.65"
          />
          {/* Head */}
          <ellipse
            cx="65"
            cy="56"
            rx="22"
            ry="19"
            fill="#FFFCF7"
            stroke="#57443F"
            strokeWidth="1.4"
          />
          <ellipse cx="51" cy="60" rx="4.5" ry="2.6" fill="#E8C4C0" fillOpacity="0.7" />
          <ellipse cx="79" cy="60" rx="4.5" ry="2.6" fill="#E8C4C0" fillOpacity="0.7" />
          <circle cx="57" cy="54" r="1.9" fill="#57443F" />
          <circle cx="75" cy="54" r="1.9" fill="#57443F" />
          <path
            d="M64 59C64 57.8 68 57.8 68 59C68 60.2 66 61 66 61C66 61 64 60.2 64 59Z"
            fill="#C98C91"
          />
          {/* Tiny envelope held out */}
          <g transform="translate(86, 74) rotate(-8)">
            <rect
              x="0"
              y="0"
              width="34"
              height="24"
              rx="2"
              fill="#F7F0E8"
              stroke="#57443F"
              strokeWidth="1.25"
            />
            <path
              d="M1 1L17 14L33 1"
              stroke="#57443F"
              strokeWidth="1.1"
              strokeLinejoin="round"
            />
            <circle cx="17" cy="13" r="3" fill="#C98C91" />
          </g>
          {/* Paw holding envelope */}
          <ellipse
            cx="84"
            cy="88"
            rx="6"
            ry="4"
            fill="#FFFCF7"
            stroke="#57443F"
            strokeWidth="1.25"
          />
        </svg>
        {caption && (
          <span className="font-hand text-sm text-[#7C6862] mt-1">{caption}</span>
        )}
      </motion.div>
    );
  }

  // Default: 'flower' — holding a tiny pink flower
  return (
    <motion.div
      className={`inline-flex flex-col items-center select-none ${className}`}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <svg
        viewBox="0 0 146 134"
        fill="none"
        aria-label="Little bunny holding a tiny pink flower"
        className="w-32 h-auto"
      >
        <ellipse cx="72" cy="120" rx="36" ry="5.5" fill="#57443F" fillOpacity="0.08" />
        {/* Tail */}
        <circle
          cx="40"
          cy="101"
          r="7"
          fill="#FFFCF7"
          stroke="#57443F"
          strokeWidth="1.3"
        />
        {/* Body */}
        <path
          d="M45 112C41 93 50 75 68 75C86 75 94 93 90 112C86 116 49 116 45 112Z"
          fill="#FFFCF7"
          stroke="#57443F"
          strokeWidth="1.4"
        />
        {/* Ears */}
        <ellipse
          cx="57"
          cy="30"
          rx="7.5"
          ry="20"
          transform="rotate(-9 57 30)"
          fill="#FFFCF7"
          stroke="#57443F"
          strokeWidth="1.35"
        />
        <ellipse
          cx="57"
          cy="31"
          rx="3.3"
          ry="12"
          transform="rotate(-9 57 31)"
          fill="#E8C4C0"
          fillOpacity="0.65"
        />
        <ellipse
          cx="77"
          cy="29"
          rx="7.5"
          ry="20"
          transform="rotate(10 77 29)"
          fill="#FFFCF7"
          stroke="#57443F"
          strokeWidth="1.35"
        />
        <ellipse
          cx="77"
          cy="30"
          rx="3.3"
          ry="12"
          transform="rotate(10 77 30)"
          fill="#E8C4C0"
          fillOpacity="0.65"
        />
        {/* Head */}
        <ellipse
          cx="67"
          cy="58"
          rx="22"
          ry="19"
          fill="#FFFCF7"
          stroke="#57443F"
          strokeWidth="1.4"
        />
        <ellipse cx="53" cy="62" rx="4.5" ry="2.6" fill="#E8C4C0" fillOpacity="0.7" />
        <ellipse cx="81" cy="62" rx="4.5" ry="2.6" fill="#E8C4C0" fillOpacity="0.7" />
        <circle cx="59" cy="56" r="1.9" fill="#57443F" />
        <circle cx="77" cy="56" r="1.9" fill="#57443F" />
        <path
          d="M66 61C66 59.8 70 59.8 70 61C70 62.2 68 63 68 63C68 63 66 62.2 66 61Z"
          fill="#C98C91"
        />
        <path
          d="M64.5 64.5C66 66 70 66 71.5 64.5"
          stroke="#57443F"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
        {/* Tiny flower stem & blossom */}
        <path
          d="M93 96C98 83 102 68 104 54"
          stroke="#7B856D"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M99 77C107 75 111 70 109 65C103 66 100 71 99 77Z"
          fill="#A4AD96"
          fillOpacity="0.45"
          stroke="#7B856D"
          strokeWidth="0.9"
        />
        <g transform="translate(105, 50)">
          <circle cx="0" cy="-6" r="4.5" fill="#E8C4C0" stroke="#C98C91" strokeWidth="0.8" />
          <circle cx="6" cy="-1.5" r="4.5" fill="#E8C4C0" stroke="#C98C91" strokeWidth="0.8" />
          <circle cx="3.8" cy="5.5" r="4.5" fill="#E8C4C0" stroke="#C98C91" strokeWidth="0.8" />
          <circle cx="-3.8" cy="5.5" r="4.5" fill="#E8C4C0" stroke="#C98C91" strokeWidth="0.8" />
          <circle cx="-6" cy="-1.5" r="4.5" fill="#E8C4C0" stroke="#C98C91" strokeWidth="0.8" />
          <circle cx="0" cy="0" r="2.7" fill="#C98C91" />
        </g>
        {/* Paw holding flower */}
        <ellipse
          cx="88"
          cy="90"
          rx="6"
          ry="4"
          fill="#FFFCF7"
          stroke="#57443F"
          strokeWidth="1.25"
        />
      </svg>
      {caption && (
        <span className="font-hand text-sm text-[#7C6862] mt-1">{caption}</span>
      )}
    </motion.div>
  );
};
