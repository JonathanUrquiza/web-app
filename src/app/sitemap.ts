import { MetadataRoute } from 'next';
import { siteUrl } from './site-url';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    '/',
    '/devweb',
    '/devweb/proyect',
    '/devweb/view',
    '/resume/dashboard',
    '/promociones',
    '/promociones/front',
    '/promociones/back',
    '/promociones/web'
  ].map((path) => ({ url: `${siteUrl}${path}` }));
}
