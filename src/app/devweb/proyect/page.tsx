import GridCardContainer from '@/components/desarrollo/grid/GridCardContainer'
import React from 'react'
import type { Metadata } from 'next'
import { socialMetadata } from '../../social-metadata'

const description = 'Proyectos de desarrollo web frontend de Jonathan Urquiza en DevUrWeb.'
export const metadata: Metadata = {
  title: 'Proyectos web',
  description,
  alternates: { canonical: '/devweb/proyect' },
  robots: { index: false, follow: true },
  ...socialMetadata('Proyectos web', description, '/devweb/proyect', '/devweb/opengraph-image')
}

export default function page() {
  return (
    <>
    <h1 className="visually-hidden">Proyectos Web — DevUrWeb</h1>
    <GridCardContainer/>
    </>
  )
}
