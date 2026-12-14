import React from 'react'
import { motion } from 'framer-motion'

const EASE = [0.23, 1, 0.32, 1] as const

type Props = { playStoreUrl: string; appStoreUrl: string }

export function AppDownloadSection({ playStoreUrl, appStoreUrl }: Props) {
  return (
    <motion.section
      aria-labelledby="dhyas-app-heading"
      initial={{ opacity: 0, y: 18, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, ease: EASE, delay: 0.2 }}
      className="relative z-10 px-4 pb-6 pt-9 sm:px-5"
    >
      <div className="flex items-center justify-center gap-2.5 sm:gap-3">
        <motion.span
          aria-hidden
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: EASE, delay: 0.28 }}
          className="h-[3px] w-6 shrink-0 origin-right rounded-full bg-[#f47c20] min-[380px]:w-10 sm:w-14"
        />
        <h2
          id="dhyas-app-heading"
          className="whitespace-nowrap text-[16.5px] font-bold tracking-[-0.01em] text-navy min-[380px]:text-[19px] sm:text-[21px]"
        >
          Download the DHYAS AI App
        </h2>
        <motion.span
          aria-hidden
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: EASE, delay: 0.28 }}
          className="h-[3px] w-6 shrink-0 origin-left rounded-full bg-[#f47c20] min-[380px]:w-10 sm:w-14"
        />
      </div>

      <div className="mt-5 flex items-center justify-center gap-3 sm:gap-5">
        <StoreButton href={playStoreUrl} label="Get it on Google Play" delay={0.28}>
          <PlayLogo />
          <span className="flex flex-col items-start leading-none">
            <span className="text-[9.5px] font-medium tracking-[0.02em]">GET IT ON</span>
            <span className="mt-[3px] text-[16.5px] font-semibold tracking-[-0.01em] min-[380px]:text-[18px]">
              Google Play
            </span>
          </span>
        </StoreButton>
        <StoreButton href={appStoreUrl} label="Download on the App Store" delay={0.36}>
          <AppleLogo />
          <span className="flex flex-col items-start leading-none">
            <span className="text-[9.5px] font-medium">Download on the</span>
            <span className="mt-[3px] text-[16.5px] font-semibold tracking-[-0.01em] min-[380px]:text-[18px]">
              App Store
            </span>
          </span>
        </StoreButton>
      </div>
    </motion.section>
  )
}

function StoreButton({
  href,
  label,
  delay,
  children,
}: {
  href: string
  label: string
  delay: number
  children: React.ReactNode
}) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      initial={{ opacity: 0, y: 14, scale: 0.94 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover="hover"
      whileTap={{ scale: 0.96 }}
      variants={{
        hover: {
          scale: 1.045,
          y: -3,
          boxShadow: '0 12px 24px rgba(0, 0, 0, 0.28)',
        },
      }}
      transition={{ duration: 0.22, ease: EASE, delay }}
      className="relative flex h-[50px] w-[138px] items-center justify-center gap-2 overflow-hidden rounded-[9px] border border-[#a6a6a6] bg-black px-2.5 text-white shadow-[0_4px_10px_rgba(0,0,0,0.18)] outline-none focus-visible:ring-2 focus-visible:ring-[#1d7cf2] focus-visible:ring-offset-2 min-[380px]:w-[150px] sm:h-[54px] sm:w-[164px]"
    >
      {/* Subtle diagonal gleam on hover */}
      <motion.span
        aria-hidden
        className="pointer-events-none absolute inset-y-0 -left-10 w-8 skew-x-[-20deg] bg-white/20 blur-[1px]"
        variants={{ hover: { x: 220 } }}
        transition={{ duration: 0.55, ease: 'easeInOut' }}
      />
      {children}
    </motion.a>
  )
}

function PlayLogo() {
  return (
    <svg viewBox="0 0 28 30" className="h-[26px] w-[24px] shrink-0" aria-hidden>
      <path fill="#00d7fe" d="M1.2 1 15.6 15 1.2 29c-.5-.3-.7-.9-.7-1.6V2.6c0-.7.2-1.3.7-1.6Z" />
      <path fill="#ffce00" d="m20.4 19.8-4.8-4.8 4.8-4.8 5.4 3.1c1.5.9 1.5 2.4 0 3.3l-5.4 3.2Z" />
      <path fill="#ff3a44" d="M20.4 19.8 15.6 15 1.2 29c.5.5 1.4.6 2.4 0l16.8-9.2Z" />
      <path fill="#00f076" d="M20.4 10.2 3.6 1C2.6.4 1.7.5 1.2 1l14.4 14 4.8-4.8Z" />
    </svg>
  )
}

function AppleLogo() {
  return (
    <svg viewBox="0 0 24 28" className="h-[26px] w-[22px] shrink-0" aria-hidden>
      <path
        fill="#fff"
        d="M19.6 14.9c0-3.5 2.9-5.2 3-5.3-1.6-2.4-4.2-2.7-5.1-2.7-2.2-.2-4.2 1.3-5.3 1.3-1.1 0-2.8-1.3-4.6-1.2-2.4 0-4.6 1.4-5.8 3.5-2.5 4.3-.6 10.7 1.8 14.2 1.2 1.7 2.6 3.6 4.4 3.5 1.8-.1 2.4-1.1 4.6-1.1 2.1 0 2.7 1.1 4.6 1.1 1.9 0 3.1-1.7 4.2-3.4 1.3-2 1.9-3.9 1.9-4-.1 0-3.7-1.4-3.7-5.9ZM16.1 4.6c1-1.2 1.6-2.8 1.4-4.4-1.4.1-3.1.9-4.1 2.1-.9 1-1.7 2.7-1.5 4.3 1.6.1 3.2-.8 4.2-2Z"
      />
    </svg>
  )
}
