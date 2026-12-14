import React from 'react'
import { motion } from 'framer-motion'

const EASE = [0.23, 1, 0.32, 1] as const

type LinkCardProps = {
  index: number
  href: string
  title: string
  detail: string
  detailSize: 'lg' | 'md' | 'sm'
  color: string
  gradient: string
  icon: React.ReactNode
  label: string
}

export function LinkCard({ index, href, title, detail, detailSize, color, gradient, icon, label }: LinkCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: EASE, delay: 0.25 + index * 0.06 }}
    >
    <motion.a
      href={href}
      aria-label={label}
      whileHover="hover"
      transition={{ duration: 0.2, ease: EASE }}
      whileTap={{ scale: 0.985 }}
      className="group relative flex min-h-[84px] items-stretch overflow-hidden rounded-[30px] bg-white shadow-[0_6px_16px_rgba(30,40,90,0.10),0_1px_3px_rgba(30,40,90,0.08)] outline-none transition-shadow duration-200 ease-out hover:shadow-[0_12px_26px_rgba(30,40,90,0.16),0_2px_5px_rgba(30,40,90,0.08)] focus-visible:ring-2 focus-visible:ring-[#1d7cf2] sm:min-h-[92px]"
      variants={{ hover: { y: -3 } }}
    >
      {/* Icon block with slanted edge */}
      <div
        className="relative w-[86px] shrink-0 sm:w-[106px]"
        style={{ background: gradient, clipPath: 'polygon(0 0, 100% 0, 78% 100%, 0 100%)' }}
      >
        <span
          aria-hidden
          className="absolute -right-3 -top-6 h-14 w-20 rotate-[-18deg] rounded-full bg-white/20"
        />
        <motion.span
          className="absolute inset-y-0 left-0 flex w-[80%] items-center justify-center text-white"
          variants={{ hover: { scale: 1.07 } }}
          transition={{ duration: 0.18, ease: EASE }}
        >
          {icon}
        </motion.span>
      </div>

      {/* Divider + text */}
      <div className="-ml-2 flex min-w-0 flex-1 items-center gap-2.5 py-3 pr-1 sm:-ml-1 sm:gap-3">
        <span aria-hidden className="h-[42px] w-[3px] shrink-0 rounded-full" style={{ background: color }} />
        <div className="min-w-0 flex-1">
          <p className="text-[15.5px] font-bold leading-[1.15] tracking-[-0.01em] text-navy sm:text-[18px]">
            {title}
          </p>
          <p
            className={
              detailSize === 'lg'
                ? 'mt-1 text-[16.5px] font-semibold leading-tight text-ink sm:text-[18.5px]'
                : detailSize === 'md'
                  ? 'mt-1 text-[14px] font-medium leading-[1.3] text-ink sm:text-[15px]'
                  : 'mt-1 text-[13px] font-medium leading-[1.35] text-ink sm:text-[14px]'
            }
          >
            {detail}
          </p>
        </div>
      </div>

      {/* Arrow */}
      <motion.span
        aria-hidden
        className="flex w-9 shrink-0 items-center justify-center pr-2.5 sm:w-11 sm:pr-3"
        style={{ color }}
        variants={{ hover: { x: 4 } }}
        transition={{ duration: 0.18, ease: EASE }}
      >
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 5l7 7-7 7" />
        </svg>
      </motion.span>
    </motion.a>
    </motion.div>
  )
}
