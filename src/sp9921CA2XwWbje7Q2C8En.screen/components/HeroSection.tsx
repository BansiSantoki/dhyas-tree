import React from 'react'
import { motion } from 'framer-motion'

const EASE = [0.23, 1, 0.32, 1] as const

export const LOGO_URL = 'https://cdn.magicpatterns.com/uploads/u6NvmRdc9fB1ECVnD9f44p/dhyas_ai_logo_transparent.png'
export const BUILDING_URL =
  'https://cdn.magicpatterns.com/patterns/generated-images/564c8294-0fb6-46ef-ada0-14113b308930.jpg'

export function HeroSection() {
  return (
    <header className="fixed inset-x-0 top-0 z-20 mx-auto h-[300px] w-full max-w-[460px] sm:h-[330px]">
      {/* Brand column */}
      <div className="absolute left-0 top-[72px] w-[56%] pl-5 sm:top-[80px] sm:pl-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3, ease: EASE }}
        >
          <motion.img
            src={LOGO_URL}
            alt="DHYAS.AI – A Media Solutions"
            width={391}
            height={158}
            className="block h-auto w-full max-w-[210px] select-none"
            draggable={false}
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: EASE, delay: 0.15 }}
          className="mt-4 pl-1"
        >
          <p className="-rotate-[4deg] font-script text-[20px] font-bold leading-[1.25] text-navy sm:text-[22px]">
            Empowering Brands,
            <br />
            Every Single Day
          </p>
          <svg
            aria-hidden
            viewBox="0 0 150 16"
            className="mt-3 h-[12px] w-[128px] -rotate-[3deg]"
            fill="none"
          >
            <path
              d="M3 12 C 40 4, 95 2, 147 5"
              stroke="#f47c20"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d="M14 14 C 50 9, 90 8, 120 9"
              stroke="#f7a23e"
              strokeWidth="2"
              strokeLinecap="round"
              opacity="0.8"
            />
          </svg>
        </motion.div>
      </div>

      {/* Building */}
      <motion.div
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3, ease: EASE, delay: 0.08 }}
        className="absolute right-0 top-[42px] w-[47%] max-w-[215px]"
      >
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <svg viewBox="0 0 200 278" className="block h-auto w-full" role="img" aria-label="JK Heights building, home of DHYAS.AI">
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
