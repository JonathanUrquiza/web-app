import React from 'react'
import GridContainer from '@/components/desarrollo/grid/GridContainer'
import type { Metadata } from 'next'
import { socialMetadata } from '../../social-metadata'

const description = 'Ejercicios y proyectos web de freeCodeCamp realizados por Jonathan Urquiza.'
export const metadata: Metadata = {
  title: 'Proyectos de freeCodeCamp',
  description,
  alternates: { canonical: '/devweb/view' },
  robots: { index: false, follow: true },
  ...socialMetadata('Proyectos de freeCodeCamp', description, '/devweb/view', '/devweb/opengraph-image')
}

export default function page() {
    return (
        <>
        <h1 className="visually-hidden">Proyectos FreeCodeCamp — DevurWeb</h1>
        <GridContainer/>
        </>
  )
}
