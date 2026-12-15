export const langs = ['ca', 'es'] as const;
export type Lang = (typeof langs)[number];

/** Each page has one slug per language. Old URLs from the previous site are kept where they existed. */
export const routes = {
  home: { ca: '', es: '' },
  about: { ca: 'sobre-mi', es: 'sobre-mi' },
  services: { ca: 'serveis', es: 'servicios' },
  'svc-lecto': {
    ca: 'serveis/alteracions-en-la-lectura-i-o-escriptura',
    es: 'servicios/alteraciones-en-la-lectura-y-o-escritura',
  },
  'svc-parla': { ca: 'serveis/alteracions-en-la-parla', es: 'servicios/alteraciones-en-el-habla' },
  'svc-veu': { ca: 'serveis/alteracions-en-la-veu', es: 'servicios/alteraciones-en-la-voz' },
  'svc-orofacial': { ca: 'serveis/disfuncions-orofacials', es: 'servicios/disfunciones-orofaciales' },
  faq: { ca: 'faqs', es: 'faqs' },
  contact: { ca: 'contacte', es: 'contacto' },
  legal: { ca: 'avis-legal', es: 'aviso-legal' },
  privacy: { ca: 'politica-de-privacitat', es: 'politica-de-privacidad' },
  cookies: { ca: 'politica-de-cookies', es: 'politica-de-cookies' },
} as const;

export type RouteKey = keyof typeof routes;

export function path(key: RouteKey, lang: Lang): string {
  const slug = routes[key][lang];
  return slug ? `/${lang}/${slug}/` : `/${lang}/`;
}

export const otherLang = (lang: Lang): Lang => (lang === 'ca' ? 'es' : 'ca');
