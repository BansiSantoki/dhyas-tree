import React from 'react'
import { motion } from 'framer-motion'

import { Header, LOGO_URL } from './Header'

const EASE = [0.23, 1, 0.32, 1] as const

export { LOGO_URL }
export const BUILDING_URL =
  'https://cdn.magicpatterns.com/patterns/generated-images/564c8294-0fb6-46ef-ada0-14113b308930.jpg'

/**
 * Scrollable hero section holding the brand header and JK Heights building image.
 */
export function HeroSection() {
  return (
    <header className="relative z-10 mx-auto h-[300px] w-full max-w-[460px] shrink-0 sm:h-[344px]">
      <Header />

      {/* Building: smoothly enters from the right with subtle scale-up + gentle float */}
      <motion.div
        initial={{ opacity: 0, x: 28, scale: 0.97 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: EASE, delay: 0.12 }}
        className="absolute right-0 top-[42px] w-[47%] max-w-[215px]"
      >
        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.7 }}
        >
          <svg
            viewBox="0 0 200 278"
            className="block h-auto w-full"
            role="img"
            aria-label="JK Heights building, home of DHYAS.AI"
          >
            <defs>
              <clipPath id="dhyas-building-clip">
                <path d={SHAPE} />
              </clipPath>
            </defs>
            <image
              href={BUILDING_URL}
              x="0"
              y="0"
              width="200"
              height="278"
              preserveAspectRatio="xMidYMid slice"
              clipPath="url(#dhyas-building-clip)"
            />
            <path d={SHAPE} stroke="#ffffff" strokeWidth="3" fill="none" opacity="0.9" />
            <path d={ORANGE_EDGE} stroke="#f7931e" strokeWidth="6" fill="none" strokeLinecap="round" />
          </svg>
        </motion.div>
      </motion.div>
    </header>
  )
}

/** Rounded, left-pointing frame around the building. */
const SHAPE =
  'M68 2 H200 V276 H92 Q76 276 66 264 L10 160 Q2 146 10 132 L52 14 Q57 2 68 2 Z'

/** The orange curved border that hugs the lower-left edge. */
const ORANGE_EDGE = 'M7 150 Q1 160 8 172 L63 265 Q73 275 90 275 H200'
