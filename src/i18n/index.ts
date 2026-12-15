import { ca } from './ca';
import { es } from './es';
import type { Lang } from './routes';

export const getT = (lang: Lang) => (lang === 'ca' ? ca : es);
export * from './routes';
