# laialogopeda.com

Web de Laia Logopeda, feta amb [Astro](https://astro.build), en català (`/ca/`) i castellà (`/es/`), preparada per publicar a Vercel.

## Treballar-hi en local

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera la web a dist/
```

## On es canvia cada cosa

| Què | Fitxer |
| --- | --- |
| Telèfon, correu, adreça, xarxes, NIF | `src/site.ts` |
| Textos en català | `src/i18n/ca.ts` |
| Textos en castellà | `src/i18n/es.ts` |
| Avís legal, privacitat i cookies | `src/i18n/legal.ts` |
| Adreces (slugs) de les pàgines | `src/i18n/routes.ts` |
| Fotos | `src/assets/` (s'optimitzen soles en AVIF/WebP) |
| Colors, tipografia i animacions | `src/styles/global.css` i `src/scripts/motion.ts` |
| Redireccions de la web antiga | `vercel.json` |

## Publicar a Vercel

1. A [vercel.com](https://vercel.com), **Add New → Project** i importa aquest repositori. Vercel detecta Astro sol; no cal canviar res.
2. A **Settings → Environment Variables**, afegeix `PUBLIC_WEB3FORMS_KEY` amb la clau de [web3forms.com](https://web3forms.com) (es demana amb el correu `laiacarbonell.logopeda@gmail.com`, que és on arribaran els missatges). Torna a desplegar.
3. A **Settings → Domains**, afegeix `www.laialogopeda.com` i `laialogopeda.com` i segueix les instruccions de DNS que dona Vercel al proveïdor del domini.

## SEO inclòs

- Adreces iguals que la web antiga (`/ca/serveis/…`, `/es/servicios/…`) i redireccions 301 de les que han canviat.
- `hreflang` català/castellà, URL canòniques, sitemap (`/sitemap-index.xml`) i `robots.txt`.
- Dades estructurades: negoci local (MedicalBusiness), preguntes freqüents (FAQPage) i ruta de navegació.
- Imatges optimitzades, tipografies allotjades a la mateixa web i cap cookie.
