// Shared entrance family for every section below the hero — same duration,
// ease, rise and trigger point everywhere, so the page reads as one rhythm
// instead of each section inventing its own timing (was: 65%/70%/75%/85%
// thresholds and 0.5-0.8s durations scattered across sections, plus the
// Footer on an entirely different scrub-reversible mechanic).
export const REVEAL = {
  start: 'top 78%',
  duration: 0.6,
  ease: 'power3.out',
  y: 24,
} as const;
