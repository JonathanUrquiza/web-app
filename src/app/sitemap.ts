import { MetadataRoute } from 'next';
import { siteUrl } from './site-url';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    '/',
    '/devweb',
    '/promociones',
    '/promociones/front',
    '/promociones/back',
    '/promociones/web',
    '/privacy',
    '/terms'
  ].map((path) => ({ url: `${siteUrl}${path}` }));
}
