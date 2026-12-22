import React from 'react';

interface BotanicalProps {
  className?: string;
}

export const BotanicalCornerTopLeft: React.FC<BotanicalProps> = ({
  className = '',
}) => (
  <svg
    viewBox="0 0 180 180"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M14 156C22 104 52 58 118 22"
      stroke="#A4AD96"
      strokeWidth="1.25"
      strokeLinecap="round"
    />
    <path
      d="M42 108C26 96 20 78 24 62C42 66 52 84 42 108Z"
      fill="#A4AD96"
      fillOpacity="0.24"
      stroke="#7B856D"
      strokeWidth="1"
    />
    <path
      d="M66 76C68 56 82 40 100 36C98 56 84 72 66 76Z"
      fill="#A4AD96"
      fillOpacity="0.22"
      stroke="#7B856D"
      strokeWidth="1"
    />
    <path
      d="M78 62C96 64 114 58 126 46C110 40 90 44 78 62Z"
      fill="#E8C4C0"
      fillOpacity="0.4"
      stroke="#C98C91"
      strokeWidth="0.9"
    />
    {/* Delicate blossom */}
    <g transform="translate(122, 22)">
      <circle cx="0" cy="-7" r="5" fill="#E8C4C0" fillOpacity="0.65" />
      <circle cx="6.5" cy="-2" r="5" fill="#E8C4C0" fillOpacity="0.55" />
      <circle cx="4" cy="5.5" r="5" fill="#E8C4C0" fillOpacity="0.65" />
      <circle cx="-4" cy="5.5" r="5" fill="#E8C4C0" fillOpacity="0.55" />
      <circle cx="-6.5" cy="-2" r="5" fill="#E8C4C0" fillOpacity="0.65" />
      <circle cx="0" cy="0" r="2.6" fill="#C98C91" />
    </g>
    <path
      d="M28 134C44 132 58 124 68 112C52 108 36 116 28 134Z"
      fill="#A4AD96"
      fillOpacity="0.18"
      stroke="#7B856D"
      strokeWidth="0.9"
    />
  </svg>
);

export const BotanicalCornerBottomRight: React.FC<BotanicalProps> = ({
  className = '',
}) => (
  <svg
    viewBox="0 0 180 180"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M166 24C158 76 128 122 62 158"
      stroke="#A4AD96"
      strokeWidth="1.25"
      strokeLinecap="round"
    />
    <path
      d="M138 72C154 84 160 102 156 118C138 114 128 96 138 72Z"
      fill="#A4AD96"
      fillOpacity="0.24"
      stroke="#7B856D"
      strokeWidth="1"
    />
    <path
      d="M114 104C112 124 98 140 80 144C82 124 96 108 114 104Z"
      fill="#A4AD96"
      fillOpacity="0.22"
      stroke="#7B856D"
      strokeWidth="1"
    />
    <path
      d="M102 118C84 116 66 122 54 134C70 140 90 136 102 118Z"
      fill="#E8C4C0"
      fillOpacity="0.4"
      stroke="#C98C91"
      strokeWidth="0.9"
    />
    <g transform="translate(56, 158)">
      <circle cx="0" cy="-6" r="4.5" fill="#E8C4C0" fillOpacity="0.6" />
      <circle cx="6" cy="-1.5" r="4.5" fill="#E8C4C0" fillOpacity="0.5" />
      <circle cx="3.5" cy="5" r="4.5" fill="#E8C4C0" fillOpacity="0.6" />
      <circle cx="-3.5" cy="5" r="4.5" fill="#E8C4C0" fillOpacity="0.5" />
      <circle cx="-6" cy="-1.5" r="4.5" fill="#E8C4C0" fillOpacity="0.6" />
      <circle cx="0" cy="0" r="2.3" fill="#C98C91" />
    </g>
  </svg>
);

export const BotanicalSprigDivider: React.FC<BotanicalProps> = ({
  className = '',
}) => (
  <svg
    viewBox="0 0 220 36"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M12 18H82M138 18H208"
      stroke="#57443F"
      strokeOpacity="0.18"
      strokeWidth="0.9"
    />
    <path
      d="M92 20C102 18 118 18 128 16"
      stroke="#7B856D"
      strokeWidth="1.1"
      strokeLinecap="round"
    />
    <path
      d="M101 18C98 11 104 7 110 10C109 15 105 18 101 18Z"
      fill="#A4AD96"
      fillOpacity="0.32"
      stroke="#7B856D"
      strokeWidth="0.85"
    />
    <path
      d="M118 17C121 24 115 28 110 25C111 20 114 17 118 17Z"
      fill="#A4AD96"
      fillOpacity="0.32"
      stroke="#7B856D"
      strokeWidth="0.85"
    />
    <circle cx="110" cy="18" r="2.5" fill="#C98C91" fillOpacity="0.7" />
  </svg>
);

export const TinyPressedFlower: React.FC<BotanicalProps> = ({
  className = '',
}) => (
  <svg
    viewBox="0 0 64 84"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M32 76C31 58 32 42 33 26"
      stroke="#7B856D"
      strokeWidth="1.3"
      strokeLinecap="round"
    />
    <path
      d="M32 54C22 50 18 42 21 36C27 38 31 45 32 54Z"
      fill="#A4AD96"
      fillOpacity="0.3"
      stroke="#7B856D"
      strokeWidth="0.9"
    />
    <path
      d="M33 46C42 41 46 34 43 28C37 30 34 37 33 46Z"
      fill="#A4AD96"
      fillOpacity="0.28"
      stroke="#7B856D"
      strokeWidth="0.9"
    />
    <g transform="translate(33, 21)">
      <ellipse cx="0" cy="-9" rx="5.5" ry="7.5" fill="#E8C4C0" fillOpacity="0.75" stroke="#C98C91" strokeWidth="0.7" />
      <ellipse cx="8.5" cy="-3" rx="7.5" ry="5.5" transform="rotate(-18 8.5 -3)" fill="#E8C4C0" fillOpacity="0.7" stroke="#C98C91" strokeWidth="0.7" />
      <ellipse cx="5.5" cy="7.5" rx="5.5" ry="7" transform="rotate(24 5.5 7.5)" fill="#E8C4C0" fillOpacity="0.75" stroke="#C98C91" strokeWidth="0.7" />
      <ellipse cx="-5.5" cy="7.5" rx="5.5" ry="7" transform="rotate(-24 -5.5 7.5)" fill="#E8C4C0" fillOpacity="0.7" stroke="#C98C91" strokeWidth="0.7" />
      <ellipse cx="-8.5" cy="-3" rx="7.5" ry="5.5" transform="rotate(18 -8.5 -3)" fill="#E8C4C0" fillOpacity="0.75" stroke="#C98C91" strokeWidth="0.7" />
      <circle cx="0" cy="0" r="3.4" fill="#C98C91" />
    </g>
  </svg>
);
