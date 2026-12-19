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
2. Configura el formulari de contacte (vegeu l'apartat següent). Sense la clau, el formulari no envia res.
3. A **Settings → Domains**, afegeix `www.laialogopeda.com` i `laialogopeda.com` i segueix les instruccions de DNS que dona Vercel al proveïdor del domini.

## Formulari de contacte (Web3Forms)

Els missatges arriben al correu amb què es crea la clau, així que s'ha de fer amb `laiacarbonell.logopeda@gmail.com`.

1. A [web3forms.com](https://web3forms.com), clica **Create your Form** i posa-hi `laiacarbonell.logopeda@gmail.com`.
2. Verifica el correu des del missatge que arriba a aquella bústia i copia la clau d'accés (lletres i números amb guions).
3. A Vercel, ves al projecte → **Settings → Environment Variables** i afegeix:
   - Nom: `PUBLIC_WEB3FORMS_KEY`
   - Valor: la clau
4. A **Deployments**, obre el menú (⋯) de l'últim desplegament i clica **Redeploy**. Sense aquest pas la clau no s'aplica.
5. Envia un missatge de prova des de la web publicada i comprova que arriba.

El pla gratuït no demana targeta i permet 250 enviaments al mes.

Per provar el formulari en local, crea un fitxer `.env` (no es puja a GitHub) amb `PUBLIC_WEB3FORMS_KEY=la-clau`.

## SEO inclòs

- Adreces iguals que la web antiga (`/ca/serveis/…`, `/es/servicios/…`) i redireccions 301 de les que han canviat.
- `hreflang` català/castellà, URL canòniques, sitemap (`/sitemap-index.xml`) i `robots.txt`.
- Dades estructurades: negoci local (MedicalBusiness), preguntes freqüents (FAQPage) i ruta de navegació.
- Imatges optimitzades, tipografies allotjades a la mateixa web i cap cookie.
