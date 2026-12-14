import React from 'react'
import { motion } from 'framer-motion'

/**
 * Full-viewport fixed decorative background layer.
 * Stays completely stationary while the link banners scroll above it.
 */
export function FixedBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 h-dvh w-full overflow-hidden"
      style={{
        backgroundColor: '#fbf7f1',
        backgroundImage:
          'radial-gradient(circle at 12% 8%, rgba(217, 236, 251, 0.85), transparent 38%), radial-gradient(circle at 88% 72%, rgba(247, 147, 30, 0.08), transparent 30%), linear-gradient(180deg, #ffffff 0%, #fbf7f1 48%, #f8f2e8 100%)',
      }}
    >
      {/* Soft blue sky wash behind the fixed hero */}
      <motion.div
        className="absolute -left-24 -top-24 h-[420px] w-[520px] rounded-full bg-[#d9ecfb] opacity-80 blur-3xl"
        animate={{ scale: [1, 1.09, 1], opacity: [0.72, 0.9, 0.72], x: [0, 12, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Secondary soft blue decorative glow on the upper-right */}
      <motion.div
        className="absolute -right-28 top-16 h-[300px] w-[300px] rounded-full bg-[#d9ecfb]/60 blur-3xl"
        animate={{ scale: [1, 1.12, 1], opacity: [0.45, 0.7, 0.45], y: [0, 14, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      />

      {/* Soft warm ambient accent near lower-right */}
      <motion.div
        className="absolute bottom-24 right-[-60px] h-[240px] w-[240px] rounded-full bg-[#f7931e]/10 blur-3xl"
        animate={{ scale: [1, 1.15, 1], opacity: [0.35, 0.65, 0.35] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      />
    </div>
  )
}
