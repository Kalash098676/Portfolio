const query = (q) => typeof window !== 'undefined' && window.matchMedia(q).matches

export const prefersReducedMotion = () => query('(prefers-reduced-motion: reduce)')
export const hasFinePointer = () => query('(hover: hover) and (pointer: fine)')
export const isSmallScreen = () => query('(max-width: 820px)')
