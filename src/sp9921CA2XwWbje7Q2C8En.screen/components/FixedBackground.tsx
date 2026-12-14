import React from 'react'
import { motion } from 'framer-motion'

import { Footer } from './Footer'

/**
 * Full-viewport fixed decorative background layer.
 * Stays stationary while foreground content scrolls smoothly above it.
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
      {/* Soft blue sky wash behind the hero */}
      <motion.div
        className="absolute -left-24 -top-24 h-[420px] w-[520px] rounded-full bg-[#d9ecfb] opacity-80 blur-3xl"
        animate={{ scale: [1, 1.08, 1], opacity: [0.72, 0.88, 0.72] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Subtle secondary blue accent glow on the upper-right */}
      <div className="absolute -right-28 top-16 h-[280px] w-[280px] rounded-full bg-[#d9ecfb]/55 blur-3xl" />

      {/* Fixed orange and dark-blue decorative waves anchored at the bottom */}
      <div className="absolute inset-x-0 bottom-0 w-full">
        <Footer />
      </div>
    </div>
  )
}
