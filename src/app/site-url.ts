const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://devurweb.com.ar';
const url = new URL(configuredUrl);

if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password ||
    url.pathname !== '/' || url.search || url.hash) {
  throw new Error('NEXT_PUBLIC_SITE_URL must be an HTTP(S) origin without a path, credentials, query, or fragment.');
}

if (process.env.NODE_ENV === 'production' && (url.protocol !== 'https:' ||
    url.hostname === 'localhost' || url.hostname === '127.0.0.1' || url.hostname === '[::1]')) {
  throw new Error('NEXT_PUBLIC_SITE_URL must be a public HTTPS origin in production.');
}

export const siteUrl = url.origin;
