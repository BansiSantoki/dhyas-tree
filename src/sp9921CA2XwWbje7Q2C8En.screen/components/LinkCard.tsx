import React from 'react'
import { motion } from 'framer-motion'

const EASE = [0.23, 1, 0.32, 1] as const
const DEFAULT_SHADOW = '0 6px 16px rgba(30,40,90,0.10), 0 1px 3px rgba(30,40,90,0.08)'

type LinkCardProps = {
  index: number
  href: string
  title: string
  detail: string
  detailSize: 'lg' | 'md' | 'sm'
  color: string
  glowColor: string
  gradient: string
  icon: React.ReactNode
  label: string
}

export function LinkCard({
  index,
  href,
  title,
  detail,
  detailSize,
  color,
  glowColor,
  gradient,
  icon,
  label,
}: LinkCardProps) {
  const isExternal = href.startsWith('http://') || href.startsWith('https://')
  const hoverShadow = `0 14px 28px ${glowColor}, 0 3px 8px rgba(30,40,90,0.08)`

  return (
    <motion.div
      initial={{ opacity: 0, y: 22, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.48, ease: EASE, delay: 0.16 + index * 0.08 }}
    >
      <motion.a
        href={href}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noopener noreferrer' : undefined}
        aria-label={label}
        initial="rest"
        whileHover="hover"
        whileTap={{ scale: 0.975 }}
        variants={{
          rest: { y: 0, boxShadow: DEFAULT_SHADOW },
          hover: { y: -4, boxShadow: hoverShadow },
        }}
        transition={{ duration: 0.22, ease: EASE }}
        className="group relative flex min-h-[84px] items-stretch overflow-hidden rounded-[30px] bg-white outline-none focus-visible:ring-2 focus-visible:ring-[#1d7cf2] sm:min-h-[92px]"
      >
        {/* Icon block with slanted edge + subtle glossy shimmer */}
        <div
          className="relative w-[86px] shrink-0 overflow-hidden sm:w-[106px]"
          style={{ background: gradient, clipPath: 'polygon(0 0, 100% 0, 78% 100%, 0 100%)' }}
        >
          <span
            aria-hidden
            className="absolute -right-3 -top-6 h-14 w-20 rotate-[-18deg] rounded-full bg-white/20"
          />
          {/* Continuous staggered sheen sweep across icon block */}
          <motion.span
            aria-hidden
            className="pointer-events-none absolute inset-y-0 -left-12 w-10 skew-x-[-20deg] bg-white/25 blur-[1px]"
            animate={{ x: [0, 175] }}
            transition={{
              duration: 1.1,
              repeat: Infinity,
              repeatDelay: 4.5,
              delay: 0.8 + index * 0.55,
              ease: 'easeInOut',
            }}
          />
          <motion.span
            className="absolute inset-y-0 left-0 flex w-[80%] items-center justify-center text-white"
            initial={{ scale: 0.65, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.45, ease: EASE, delay: 0.22 + index * 0.08 }}
          >
            <motion.span
              className="flex items-center justify-center"
              variants={{ rest: { scale: 1 }, hover: { scale: 1.12 } }}
              transition={{ duration: 0.2, ease: EASE }}
            >
              {icon}
            </motion.span>
          </motion.span>
        </div>

        {/* Divider + text */}
        <div className="-ml-2 flex min-w-0 flex-1 items-center gap-2.5 py-3 pr-1 sm:-ml-1 sm:gap-3">
          <motion.span
            aria-hidden
            className="h-[42px] w-[3px] shrink-0 rounded-full"
            style={{ background: color }}
            variants={{ rest: { scaleY: 1 }, hover: { scaleY: 1.16 } }}
            transition={{ duration: 0.2, ease: EASE }}
          />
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

        {/* Arrow with subtle periodic nudge + hover slide */}
        <motion.span
          aria-hidden
          className="flex w-9 shrink-0 items-center justify-center pr-2.5 sm:w-11 sm:pr-3"
          style={{ color }}
          variants={{ rest: { x: 0 }, hover: { x: 6 } }}
          transition={{ duration: 0.2, ease: EASE }}
        >
          <motion.svg
            viewBox="0 0 24 24"
            className="h-7 w-7"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            animate={{ x: [0, 3.5, 0] }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
              repeatDelay: 2.8,
              delay: 1 + index * 0.35,
              ease: 'easeInOut',
            }}
          >
            <path d="M9 5l7 7-7 7" />
          </motion.svg>
        </motion.span>
      </motion.a>
    </motion.div>
  )
}
