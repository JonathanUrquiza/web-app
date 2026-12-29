import type { Metadata } from 'next';

export function socialMetadata(
  title: string,
  description: string,
  path: string,
  image = '/opengraph-image'
): Pick<Metadata, 'openGraph' | 'twitter'> {
  const socialTitle = title.endsWith(' | DevUrWeb') ? title : `${title} | DevUrWeb`;
  return {
    openGraph: { type: 'website', title: socialTitle, description, url: path },
    twitter: { card: 'summary_large_image', title: socialTitle, description, images: [image] }
  };
}
