import type { Metadata } from 'next';

export function socialMetadata(
  title: string,
  description: string,
  path: string,
  image = '/opengraph-image'
): Pick<Metadata, 'openGraph' | 'twitter'> {
  const socialTitle = title.endsWith(' | DevurWeb') ? title : `${title} | DevurWeb`;
  return {
    openGraph: {
      type: 'website',
      title: socialTitle,
      description,
      url: path,
      images: [{ url: image, width: 1200, height: 630, alt: socialTitle }]
    },
    twitter: { card: 'summary_large_image', title: socialTitle, description, images: [image] }
  };
}
