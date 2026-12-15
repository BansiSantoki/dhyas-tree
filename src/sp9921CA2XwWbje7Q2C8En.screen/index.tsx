import React, { useEffect } from 'react'
import { MotionConfig } from 'framer-motion'

import { AppDownloadSection } from './components/AppDownloadSection'
import { FixedBackground } from './components/FixedBackground'
import { Footer } from './components/Footer'
import { HeroSection } from './components/HeroSection'
import { ClapperIcon, GlobeIcon, MailIcon, PinIcon, WhatsAppIcon } from './components/Icons'
import { LinkCard } from './components/LinkCard'

type Props = Partial<typeof args>

export default function Links(props: Props) {
  const { servicesUrl, playStoreUrl, appStoreUrl, locationUrl } = { ...args, ...props }

  useEffect(() => {
    document.title = 'DHYAS.AI | A MEDIA SOLUTIONS'
    let meta = document.querySelector('meta[name="description"]')
    if (!meta) {
      meta = document.createElement('meta')
      meta.setAttribute('name', 'description')
      document.head.appendChild(meta)
    }
    meta.setAttribute(
      'content',
      'Model Videos, Daily Graphics, Video Design, Content Writing & Branding. Empowering Brands, Every Single Day.'
    )
    if (!document.querySelector('link[rel="icon"]')) {
      const icon = document.createElement('link')
      icon.setAttribute('rel', 'icon')
      icon.setAttribute('type', 'image/png')
      icon.setAttribute('href', '/favicon-32x32.png')
      document.head.appendChild(icon)
    }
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
      href: locationUrl,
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
      <div className="fixed inset-0 isolate flex h-dvh w-full flex-col overflow-hidden font-sans text-ink">
        {/* Fixed cream/blue decorative background */}
        <FixedBackground />

        {/* Completely fixed, non-scrolling viewport layout */}
        <main className="relative z-20 mx-auto flex h-full w-full max-w-115 flex-col overflow-hidden pb-[clamp(58px,10dvh,124px)]">
          <HeroSection />

          <nav
            aria-label="DHYAS.AI links"
            className="relative z-20 flex min-h-0 flex-1 flex-col justify-center gap-[clamp(6px,1.2dvh,13px)] px-4 sm:px-5"
          >
            {cards.map((card, i) => (
              <LinkCard key={card.title} index={i} {...card} />
            ))}
          </nav>

          <AppDownloadSection playStoreUrl={playStoreUrl} appStoreUrl={appStoreUrl} />
        </main>

        {/* Fixed orange & dark-blue decorative bottom waves */}
        <Footer />
      </div>
    </MotionConfig>
  )
}

export const args = {
  servicesUrl: 'https://www.dhyasai.com/#services',
  playStoreUrl: 'https://play.google.com/store/apps/details?id=com.bmac.dhyans.ai',
  appStoreUrl: 'https://www.apple.com/app-store/',
  locationUrl: 'https://www.google.com/maps/search/?api=1&query=JK+Heights,+Khamla+Road,+Nagpur,+Maharashtra',
}

export const argTypes = {
  servicesUrl: { control: 'text' },
  playStoreUrl: { control: 'text' },
  appStoreUrl: { control: 'text' },
  locationUrl: { control: 'text' },
}
