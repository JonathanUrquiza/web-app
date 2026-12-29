# Portfolio de Jonathan Urquiza

Portfolio profesional desarrollado con Next.js, React y TypeScript.

La portada presenta experiencia, proyectos, infraestructura, formación y
certificaciones en español e inglés.
Los controles de idioma y tema claro/oscuro conservan la preferencia en el
navegador. El contenido de la portada se mantiene en
[`src/components/portfolio/content.ts`](src/components/portfolio/content.ts).
Las páginas anteriores siguen disponibles desde el pie de la portada y mantienen
su contenido original.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

La portada se implementa en `src/components/portfolio/Portfolio.tsx` y sus
estilos en `src/components/portfolio/Portfolio.module.css`.

## SEO y dominio público

Las URL canónicas, los metadatos sociales, los datos estructurados y el sitemap
usan `NEXT_PUBLIC_SITE_URL` durante la compilación. Si no está definida, se usa
`https://devurweb.com.ar`. Para otro dominio, configurá la variable antes de
compilar como un origen sin ruta; en producción debe usar HTTPS y no puede
apuntar a localhost. Después de desplegar, verificá el sitemap y enviá
`https://devurweb.com.ar/sitemap.xml` a Google Search Console.
Para comprobar los metadatos generados, ejecutá `npm run build` y después
`npm run test:seo` con la misma variable de entorno usada en la compilación.

Las rutas `/devweb/proyect` y `/devweb/view` permanecen accesibles, pero están
marcadas `noindex, follow` y excluidas del sitemap porque contienen ejemplos
incompletos. Al reemplazarlos por proyectos reales, revisá su indexación y
volvé a añadir las páginas al sitemap si corresponde.

La ruta `/resume/dashboard` también permanece accesible con `noindex, follow`
y fuera del sitemap, mientras se revisan y actualizan sus datos. Cuando esté
lista, revisá su indexación y volvé a incluirla en el sitemap si corresponde.

Las redirecciones de HTTP y del dominio `www` al dominio HTTPS preferido deben
configurarse en la infraestructura que recibe esas solicitudes y verificarse
después del despliegue. No se configuran mediante esta variable.

This project uses [`next/font`](https://nextjs.org/docs/basic-features/font-optimization) to automatically optimize and load Inter, a custom Google Font.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.
