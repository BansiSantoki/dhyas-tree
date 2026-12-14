import React from 'react'
import { motion } from 'framer-motion'

const EASE = [0.23, 1, 0.32, 1] as const

export const LOGO_URL =
  'https://cdn.magicpatterns.com/uploads/u6NvmRdc9fB1ECVnD9f44p/dhyas_ai_logo_transparent.png'

/**
 * Fixed brand header containing the original DHYAS.AI logo and tagline.
 */
export function Header() {
  return (
    <div className="absolute left-0 top-[clamp(20px,4.2dvh,56px)] w-[56%] pl-5 sm:pl-6">
      {/* Logo: smooth fade-in + scale-up + gentle float + interactive hover */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: -8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EASE, delay: 0.04 }}
        whileHover={{ scale: 1.03 }}
      >
        <motion.img
          src={LOGO_URL}
          alt="DHYAS.AI – A Media Solutions"
          width={391}
          height={158}
          className="block h-auto w-[clamp(132px,20dvh,200px)] max-w-full select-none"
          draggable={false}
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
        />
      </motion.div>

      {/* Tagline: staggered line slide-up + animated brush swooshes */}
      <div className="mt-[clamp(6px,1.4dvh,16px)] pl-1">
        <p className="-rotate-[4deg] font-script text-[clamp(14.5px,2.2dvh,21px)] font-bold leading-[1.22] text-navy">
          <motion.span
            className="inline-block"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE, delay: 0.14 }}
          >
            Empowering Brands,
          </motion.span>
          <br />
          <motion.span
            className="inline-block"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE, delay: 0.22 }}
          >
            Every Single Day
          </motion.span>
        </p>
        <motion.svg
          aria-hidden
          viewBox="0 0 150 16"
          className="mt-[clamp(4px,1dvh,12px)] h-[clamp(8px,1.2dvh,12px)] w-[clamp(90px,13dvh,128px)] -rotate-[3deg]"
          fill="none"
          animate={{ scaleX: [1, 1.03, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        >
          <motion.path
            d="M3 12 C 40 4, 95 2, 147 5"
            stroke="#f47c20"
            strokeWidth="4"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.65, ease: EASE, delay: 0.3 }}
          />
          <motion.path
            d="M14 14 C 50 9, 90 8, 120 9"
            stroke="#f7a23e"
            strokeWidth="2"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.8 }}
            transition={{ duration: 0.55, ease: EASE, delay: 0.4 }}
          />
        </motion.svg>
      </div>
    </div>
  )
}
