import React from 'react'
import { motion } from 'framer-motion'

/** Fixed decorative orange + dark-blue wave anchored at the bottom of the screen. */
export function Footer() {
  return (
    <footer
      aria-hidden
      className="pointer-events-none fixed inset-x-0 bottom-0 z-10 h-[clamp(64px,11dvh,136px)] w-full overflow-hidden"
    >
      <motion.svg
        viewBox="0 0 400 120"
        preserveAspectRatio="none"
        className="absolute inset-x-[-4%] bottom-0 h-full w-[108%]"
        animate={{ x: [0, -8, 0], y: [0, 2, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      >
        {/* orange band */}
        <path
          fill="#f7931e"
          d="M0 28 C 70 58, 150 62, 230 50 C 300 40, 350 22, 400 6 V120 H0 Z"
        />
        {/* soft orange highlight */}
        <path
          fill="#ffb347"
          opacity="0.55"
          d="M0 36 C 80 64, 160 66, 240 54 C 310 44, 355 28, 400 14 V40 C 350 52, 300 64, 230 70 C 150 76, 70 70, 0 50 Z"
        />
      </motion.svg>
      <motion.svg
        viewBox="0 0 400 120"
        preserveAspectRatio="none"
        className="absolute inset-x-[-4%] bottom-0 h-full w-[108%]"
        animate={{ x: [0, 8, 0], y: [0, -2, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path
          fill="#123a9c"
          d="M0 48 C 60 80, 150 92, 240 78 C 310 68, 360 50, 400 34 V120 H0 Z"
        />
        <path
          fill="#0d2a78"
          d="M0 78 C 80 104, 180 108, 270 96 C 330 88, 370 74, 400 62 V120 H0 Z"
        />
      </motion.svg>
    </footer>
  )
}
