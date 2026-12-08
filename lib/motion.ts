export const EASE_OUT: [number, number, number, number] = [0.22, 0.61, 0.36, 1];

export const SPRING_SOFT = {
  type: "spring",
  stiffness: 280,
  damping: 28,
  mass: 0.9,
} as const;

export const REVEAL_TRANSITION = {
  duration: 0.62,
  ease: EASE_OUT,
} as const;
