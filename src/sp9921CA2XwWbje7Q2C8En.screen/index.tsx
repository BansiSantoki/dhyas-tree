import React, { useEffect } from 'react'
import { MotionConfig } from 'framer-motion'

import { AppDownloadSection } from './components/AppDownloadSection'
import { FixedBackground } from './components/FixedBackground'
import { HeroSection } from './components/HeroSection'
import { ClapperIcon, GlobeIcon, MailIcon, PinIcon, WhatsAppIcon } from './components/Icons'
import { LinkCard } from './components/LinkCard'

type Props = Partial<typeof args>

export default function Links(props: Props) {
  const { servicesUrl, playStoreUrl, appStoreUrl } = { ...args, ...props }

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
      glowColor: 'rgba(34, 179, 58, 0.28)',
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
      glowColor: 'rgba(29, 124, 242, 0.28)',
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
      glowColor: 'rgba(232, 36, 125, 0.26)',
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
      glowColor: 'rgba(155, 53, 201, 0.28)',
      gradient: 'linear-gradient(135deg, #c35ce8 0%, #8a25bf 100%)',
      icon: <MailIcon />,
      label: 'Email ask.dhyas.ai@gmail.com',
    },
    {
      href: 'https://www.google.com/maps/search/?api=1&query=5th+Floor,+JK+Heights,+Khamla+Road,+Nagpur,+Maharashtra',
      title: 'Location',
      detail: '5th Floor, JK Heights, Khamla Road, Nagpur, Maharashtra.',
      detailSize: 'md' as const,
      color: '#f5851f',
      glowColor: 'rgba(245, 133, 31, 0.28)',
      gradient: 'linear-gradient(135deg, #ffad2e 0%, #f2711c 100%)',
      icon: <PinIcon />,
      label: 'Open 5th Floor, JK Heights, Khamla Road, Nagpur in Google Maps',
    },
  ]

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative isolate h-dvh w-full overflow-hidden font-sans text-ink">
        {/* Independent fixed decorative background layer */}
        <FixedBackground />

        {/* Smoothly scrollable foreground layer */}
        <div
          className="relative z-10 h-dvh w-full overflow-y-auto overflow-x-hidden scroll-smooth"
          style={{ WebkitOverflowScrolling: 'touch' }}
        >
          <main className="relative mx-auto flex w-full max-w-[460px] flex-col pb-[136px] sm:pb-[168px]">
            <HeroSection />

            <nav aria-label="DHYAS.AI links" className="relative z-10 flex flex-col gap-[14px] px-4 pt-0 sm:px-5">
              {cards.map((card, i) => (
                <LinkCard key={card.title} index={i} {...card} />
              ))}
            </nav>

            <AppDownloadSection playStoreUrl={playStoreUrl} appStoreUrl={appStoreUrl} />
          </main>
        </div>
      </div>
    </MotionConfig>
  )
}

export const args = {
  servicesUrl: 'https://www.dhyasai.com/#services',
  playStoreUrl: 'https://play.google.com/store/apps',
  appStoreUrl: 'https://www.apple.com/app-store/',
}

export const argTypes = {
  servicesUrl: { control: 'text' },
  playStoreUrl: { control: 'text' },
  appStoreUrl: { control: 'text' },
}
