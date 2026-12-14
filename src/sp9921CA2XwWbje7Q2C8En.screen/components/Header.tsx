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
    <div className="absolute left-0 top-[68px] w-[56%] pl-5 sm:top-[76px] sm:pl-6">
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
          className="block h-auto w-full max-w-[210px] select-none"
          draggable={false}
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
        />
      </motion.div>

      {/* Tagline: staggered line slide-up + animated brush swooshes */}
      <div className="mt-4 pl-1">
        <p className="-rotate-[4deg] font-script text-[17.5px] font-bold leading-[1.25] text-navy min-[360px]:text-[20px] sm:text-[22px]">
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
          className="mt-3 h-[12px] w-[114px] -rotate-[3deg] min-[360px]:w-[128px]"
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
