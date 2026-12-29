import Dashboard from '@/components/desarrollo/dashboard/Dashboard'
import React from 'react'
import type { Metadata } from 'next'
import { socialMetadata } from '../../social-metadata'

const description = 'Dashboard de habilidades profesionales de Jonathan Urquiza.'
export const metadata: Metadata = {
  title: 'Habilidades',
  description,
  alternates: { canonical: '/resume/dashboard' },
  robots: { index: false, follow: true },
  ...socialMetadata('Habilidades', description, '/resume/dashboard', '/resume/opengraph-image')
}

export default function page() {
  return (
    <>
    <h1 className="visually-hidden">Dashboard de Habilidades — Jonathan Javier Urquiza</h1>
    <Dashboard/>
    </>
  )
}
