import React from 'react'
import { motion } from 'framer-motion'

import { Header, LOGO_URL } from './Header'

const EASE = [0.23, 1, 0.32, 1] as const

export { LOGO_URL }
export const BUILDING_URL =
  'https://cdn.magicpatterns.com/patterns/generated-images/564c8294-0fb6-46ef-ada0-14113b308930.jpg'

/**
 * Fixed top hero section holding the brand header and JK Heights building image.
 */
export function HeroSection() {
  return (
    <header className="relative z-20 mx-auto h-[clamp(178px,26dvh,275px)] w-full max-w-[460px] shrink-0">
      <Header />

      {/* Building: slides in from right + gentle float + subtle clipped light gleam */}
      <motion.div
        initial={{ opacity: 0, x: 30, scale: 0.96 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        transition={{ duration: 0.65, ease: EASE, delay: 0.1 }}
        className="absolute right-0 top-[clamp(10px,2.2dvh,28px)] flex h-[calc(100%-clamp(14px,2.8dvh,34px))] w-[47%] max-w-[205px] justify-end"
      >
        <motion.div
          className="h-full w-auto"
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.7 }}
        >
          <svg
            viewBox="0 0 200 278"
            className="block h-full w-auto max-w-full drop-shadow-[0_10px_18px_rgba(27,31,94,0.08)]"
            role="img"
            aria-label="JK Heights building, home of DHYAS.AI"
          >
            <defs>
              <clipPath id="dhyas-building-clip">
                <path d={SHAPE} />
              </clipPath>
              <linearGradient id="dhyas-building-gleam" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
                <stop offset="45%" stopColor="#ffffff" stopOpacity="0.28" />
                <stop offset="55%" stopColor="#fff7e6" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
              </linearGradient>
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
            {/* Periodic sunlight shimmer masked inside the building frame */}
            <g clipPath="url(#dhyas-building-clip)">
              <motion.rect
                x="-120"
                y="-40"
                width="90"
                height="360"
                transform="rotate(20 100 139)"
                fill="url(#dhyas-building-gleam)"
                animate={{ x: [-140, 260] }}
                transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 4.5, ease: 'easeInOut' }}
              />
            </g>
            <path d={SHAPE} stroke="#ffffff" strokeWidth="3" fill="none" opacity="0.9" />
            <motion.path
              d={ORANGE_EDGE}
              stroke="#f7931e"
              strokeWidth="6"
              fill="none"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.85, ease: EASE, delay: 0.25 }}
            />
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
