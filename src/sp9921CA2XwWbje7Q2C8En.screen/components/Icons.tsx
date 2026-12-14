import React from 'react'
import { motion } from 'framer-motion'

const base = 'h-[clamp(26px,4.2dvh,42px)] w-[clamp(26px,4.2dvh,42px)]'

export function WhatsAppIcon() {
  return (
    <div className="relative flex items-center justify-center">
      {/* Subtle green/white pulse ring */}
      <motion.span
        aria-hidden
        className="absolute inset-0 rounded-full border-2 border-white/60"
        animate={{ scale: [0.85, 1.38], opacity: [0.6, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
      />
      <motion.svg
        viewBox="0 0 32 32"
        className={base}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="round"
        animate={{ scale: [1, 1.09, 1] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path d="M16 3.5A12.5 12.5 0 0 0 5.2 22.3L3.8 28.2l6-1.5A12.5 12.5 0 1 0 16 3.5Z" />
        <path
          fill="currentColor"
          stroke="none"
          d="M11.6 9.6c.3 0 .6 0 .8.6l1.1 2.6c.1.3.1.6-.1.8l-.8 1c-.2.2-.2.5 0 .8a9 9 0 0 0 4.1 3.6c.3.1.6.1.8-.1l1.1-1.3c.2-.3.5-.3.8-.2l2.6 1.2c.3.1.5.3.5.6 0 .9-.4 2-1.4 2.6-.9.5-2.1.7-4.3-.2a14 14 0 0 1-6.1-5.6c-.9-1.6-1-3-.6-4 .4-1.1 1.2-1.7 1.8-1.8h.7Z"
        />
      </motion.svg>
    </div>
  )
}

export function GlobeIcon() {
  return (
    <motion.svg
      viewBox="0 0 32 32"
      className={base}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      animate={{ rotate: 360 }}
      transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
    >
      <circle cx="16" cy="16" r="12" />
      <ellipse cx="16" cy="16" rx="5.5" ry="12" />
      <path d="M4 16h24M6 9.5h20M6 22.5h20M16 4v24" />
    </motion.svg>
  )
}

export function ClapperIcon() {
  return (
    <motion.svg
      viewBox="0 0 32 32"
      className={base}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinejoin="round"
      animate={{ scale: [1, 1.06, 1] }}
      transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
    >
      <rect x="4.5" y="12.5" width="23" height="15" rx="2.5" />
      <motion.g
        style={{ transformOrigin: '4.2px 11.8px' }}
        animate={{ rotate: [0, -14, 3, 0] }}
        transition={{ duration: 0.72, repeat: Infinity, repeatDelay: 2.3, ease: 'easeInOut' }}
      >
        <path d="M4.2 11.8 26 6.2l-.9-3.5L3.3 8.3Z" />
        <path d="m9 7.2 2.6 3.1M14.5 5.8l2.6 3.1M20 4.4l2.6 3.1" />
      </motion.g>
      <motion.path
        fill="currentColor"
        stroke="none"
        d="M13.6 16.5v7.2a.5.5 0 0 0 .8.4l5.6-3.6a.5.5 0 0 0 0-.8l-5.6-3.6a.5.5 0 0 0-.8.4Z"
        style={{ transformOrigin: '16px 20px' }}
        animate={{ scale: [1, 1.14, 1] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
      />
    </motion.svg>
  )
}

export function MailIcon() {
  return (
    <motion.svg
      viewBox="0 0 32 32"
      className={base}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinejoin="round"
      animate={{ y: [0, -3, 0, -1.5, 0], rotate: [0, -3, 3, 0] }}
      transition={{ duration: 2.4, repeat: Infinity, repeatDelay: 0.9, ease: 'easeInOut' }}
    >
      <rect x="4" y="7.5" width="24" height="17" rx="2.5" />
      <path d="m4.8 8.6 11.2 9 11.2-9" strokeLinecap="round" />
    </motion.svg>
  )
}

export function PinIcon() {
  return (
    <div className="relative flex items-center justify-center">
      {/* Subtle location ripple at pin tip */}
      <motion.span
        aria-hidden
        className="absolute -bottom-0.5 h-2 w-5 rounded-full border border-white/75"
        animate={{ scale: [0.55, 1.35], opacity: [0.65, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
      />
      <motion.svg
        viewBox="0 0 32 32"
        className={base}
        animate={{ y: [0, -4.5, 0, -2, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 0.9, ease: 'easeInOut' }}
      >
        <path
          fill="currentColor"
          d="M16 2.8c-5.6 0-10 4.3-10 9.8 0 7.2 8.6 15.6 9 16a1.4 1.4 0 0 0 2 0c.4-.4 9-8.8 9-16 0-5.5-4.4-9.8-10-9.8Zm0 13.7a4 4 0 1 1 0-8 4 4 0 0 1 0 8Z"
        />
      </motion.svg>
    </div>
  )
}
