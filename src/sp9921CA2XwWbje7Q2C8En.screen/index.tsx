import React, { useEffect } from 'react'
import { MotionConfig, motion } from 'framer-motion'

import { HeroSection } from './components/HeroSection'
import { LinkCard } from './components/LinkCard'
import { Footer } from './components/Footer'
import { WhatsAppIcon, GlobeIcon, ClapperIcon, MailIcon, PinIcon } from './components/Icons'

type Props = Partial<typeof args>

export default function Links(props: Props) {
  const { servicesUrl } = { ...args, ...props }

  useEffect(() => {
    document.title = 'DHYAS.AI – A Media Solutions | Empowering Brands, Every Single Day'
    let meta = document.querySelector('meta[name="description"]')
    if (!meta) {
      meta = document.createElement('meta')
      meta.setAttribute('name', 'description')
      document.head.appendChild(meta)
    }
    meta.setAttribute(
      'content',
      'DHYAS.AI – A Media Solutions, Nagpur. Model videos, daily graphics, video design, content writing and branding. Get your free demo on WhatsApp.'
    )
  }, [])

  const cards = [
    {
      href: 'https://wa.me/919960065866',
      title: 'Get Your Free Demo on WhatsApp',
      detail: '+91 99600 65866',
      detailSize: 'lg' as const,
      color: '#22b33a',
      gradient: 'linear-gradient(135deg, #4be35a 0%, #16a33a 100%)',
      icon: <WhatsAppIcon />,
      label: 'Chat with DHYAS.AI on WhatsApp',
    },
    {
      href: 'https://www.dhyasai.com',
      title: 'Explore Our Website',
      detail: 'www.dhyasai.com',
      detailSize: 'lg' as const,
      color: '#1d7cf2',
      gradient: 'linear-gradient(135deg, #3fb4ff 0%, #1463e6 100%)',
      icon: <GlobeIcon />,
      label: 'Open www.dhyasai.com',
    },
    {
      href: servicesUrl,
      title: 'Explore Our Creative Services',
      detail: 'Model Videos | Daily Graphics | Video Design | Content Writing | Branding',
      detailSize: 'sm' as const,
      color: '#e8247d',
      gradient: 'linear-gradient(135deg, #ff4fa0 0%, #d6126a 100%)',
      icon: <ClapperIcon />,
      label: 'Explore DHYAS.AI creative services',
    },
    {
      href: 'mailto:ask.dhyas.ai@gmail.com?subject=Enquiry%20for%20DHYAS.AI',
      title: 'Email Your Enquiry',
      detail: 'ask.dhyas.ai@gmail.com',
      detailSize: 'lg' as const,
      color: '#9b35c9',
      gradient: 'linear-gradient(135deg, #c35ce8 0%, #8a25bf 100%)',
      icon: <MailIcon />,
      label: 'Email ask.dhyas.ai@gmail.com',
    },
    {
      href: 'https://www.google.com/maps/search/?api=1&query=JK+Heights,+Khamla+Road,+Nagpur,+Maharashtra',
      title: 'Location',
      detail: '5th Floor, JK Heights, Khamla Road, Nagpur, Maharashtra.',
      detailSize: 'md' as const,
      color: '#f5851f',
      gradient: 'linear-gradient(135deg, #ffad2e 0%, #f2711c 100%)',
      icon: <PinIcon />,
      label: 'Open JK Heights, Khamla Road, Nagpur in Google Maps',
    },
  ]

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative h-screen w-full overflow-hidden bg-cream bg-fixed font-sans text-ink">
        {/* soft sky wash behind the hero */}
        <motion.div
          aria-hidden
          className="pointer-events-none fixed -left-24 -top-24 h-[420px] w-[520px] rounded-full bg-[#d9ecfb] opacity-80 blur-3xl"
          animate={{ scale: [1, 1.08, 1], opacity: [0.72, 0.88, 0.72] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />

        <main className="relative mx-auto w-full max-w-[460px]">
          <HeroSection />

          <nav
            aria-label="DHYAS.AI links"
            className="relative z-10 mt-[300px] flex h-[calc(100vh-300px)] flex-col gap-[14px] overflow-y-auto px-4 pt-0 sm:mt-[330px] sm:h-[calc(100vh-330px)] sm:px-5"
          >
            {cards.map((card, i) => (
              <LinkCard key={card.title} index={i} {...card} />
            ))}
          </nav>

        </main>

        <Footer />
      </div>
    </MotionConfig>
  )
}

export const args = {
  servicesUrl: 'https://www.dhyasai.com/#services',
}

export const argTypes = {
  servicesUrl: { control: 'text' },
}
