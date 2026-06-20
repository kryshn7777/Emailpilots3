// Tiny shared scroll state, written by App's Lenis listener and read inside the
// R3F useFrame loop — avoids React re-renders for per-frame parallax.
export const scroll = { y: 0, progress: 0 }

// Coarse device tier so the scene can thin out on small screens (keeps 60fps).
export const isSmall =
  typeof window !== 'undefined' && !window.matchMedia('(min-width: 768px)').matches
