// GSAP Animation Configuration — Central control for all timings, easings, and durations

export const EASING = {
  smooth: "power3.out",
  bounce: "back.out(1.4)",
  elastic: "elastic.out(1, 0.4)",
  reveal: "power4.out",
  cinematic: "expo.out",
  subtle: "power2.inOut",
} as const;

export const DURATION = {
  instant: 0.15,
  fast: 0.4,
  normal: 0.65,
  slow: 1.0,
  cinematic: 1.4,
  epic: 2.0,
} as const;

export const STAGGER = {
  tight: 0.04,
  normal: 0.08,
  loose: 0.14,
  section: 0.2,
} as const;

export const SCROLL_CONFIG = {
  start: "top 85%",
  startEarly: "top 95%",
  startCenter: "top 60%",
  markers: false,
} as const;

// Responsive breakpoints for GSAP matchMedia
export const BREAKPOINTS = {
  mobile: "(max-width: 639px)",
  tablet: "(min-width: 640px) and (max-width: 1023px)",
  desktop: "(min-width: 1024px)",
  reducedMotion: "(prefers-reduced-motion: reduce)",
} as const;
