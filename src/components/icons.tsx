type IconProps = { className?: string };

const line = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

export const Arrow = ({ className = "size-6" }: IconProps) => (
  <svg {...line} className={className}><path d="M7 17L17 7M8 7h9v9" /></svg>
);
export const Play = ({ className = "size-5" }: IconProps) => (
  <svg {...line} fill="currentColor" className={className}><path d="M7 4.5v15l12-7.5z" /></svg>
);
export const Pause = ({ className = "size-5" }: IconProps) => (
  <svg {...line} strokeWidth={4} className={className}><path d="M8 5v14M16 5v14" /></svg>
);
export const SoundOn = ({ className = "size-5" }: IconProps) => (
  <svg {...line} className={className}><path d="M11 5L6 9H2v6h4l5 4V5zM19 5a10 10 0 010 14M15.5 8.5a5 5 0 010 7" /></svg>
);
export const SoundOff = ({ className = "size-5" }: IconProps) => (
  <svg {...line} className={className}><path d="M11 5L6 9H2v6h4l5 4V5zM22 9l-6 6M16 9l6 6" /></svg>
);
export const Pin = ({ className = "size-6" }: IconProps) => (
  <svg {...line} className={className}><path d="M12 21.5s7-7.2 7-12.5a7 7 0 10-14 0c0 5.300 7 12.500 7 12.500z" /><circle cx="12" cy="9" r="2.200" /></svg>
);
export const Kakao = ({ className = "size-7" }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
    <path d="M12 3.500C6.500 3.500 2 7 2 11.300c0 2.800 1.900 5.200 4.700 6.600l-1 3.600c-.1.400.300.700.600.500l4.300-2.900c.500.100.900.100 1.400.100 5.500 0 10-3.500 10-7.900S17.500 3.500 12 3.500z" />
  </svg>
);
export const Instagram = ({ className = "size-7" }: IconProps) => (
  <svg {...line} className={className}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17 7h.01" /></svg>
);
