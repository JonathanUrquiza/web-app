import React from 'react'
import 'bootstrap/dist/css/bootstrap.css'
import type { Metadata } from 'next'
import DevNavbar from '@/components/devNavbar/DevNavbar';
import { siteUrl } from '../site-url';
import { socialMetadata } from '../social-metadata';

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Inicio",
      "item": siteUrl
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Proyectos Web",
      "item": `${siteUrl}/devweb`
    }
  ]
};

const description = 'Proyectos y trabajos de desarrollo web frontend de Jonathan Javier Urquiza — DevurWeb.';

export const metadata: Metadata = {
  title: 'Portafolio',
  description,
  alternates: { canonical: '/devweb' },
  ...socialMetadata('Portafolio', description, '/devweb', '/devweb/opengraph-image')
};

export default function layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <DevNavbar />
      {children}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
    </>
  )
}
