import { en, type Content, type Locale } from './site';
import { pt } from './site.pt';

export const locales: Locale[] = ['en', 'pt'];
export const contents: Record<Locale, Content> = { en, pt };
export const getContent = (l: Locale): Content => contents[l];
export type { Content, Locale };
