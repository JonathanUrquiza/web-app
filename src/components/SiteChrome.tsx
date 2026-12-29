'use client'

import { usePathname } from 'next/navigation'
import NavbarContainer from '@/components/navbar/NavbarContainer'
import FooterContainer from '@/components/footer/FooterContainer'
import ThemeSwitcher from '@/components/ui/ThemeSwitcher/ThemeSwitcher'

export default function SiteChrome({ position }: { position: 'before' | 'after' }) {
  const pathname = usePathname()
  if (pathname === '/' || pathname === '/privacy' || pathname === '/terms') return null

  return position === 'before' ? <NavbarContainer /> : (
    <>
      <FooterContainer />
      <ThemeSwitcher />
    </>
  )
}
