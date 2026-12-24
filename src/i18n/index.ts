import { ca } from './ca';
import { es } from './es';
import type { Lang } from './routes';

// Order in which the services appear everywhere (cards, footer, Serveis page).
const serviceOrder = ['svc-veu', 'svc-orofacial', 'svc-parla', 'svc-lecto'];
const ordered = <T extends { services: { key: string }[] }>(c: T): T => ({
  ...c,
  services: [...c.services].sort((a, b) => serviceOrder.indexOf(a.key) - serviceOrder.indexOf(b.key)),
});
const caT = ordered(ca);
const esT = ordered(es);

export const getT = (lang: Lang) => (lang === 'ca' ? caT : esT);
export * from './routes';
