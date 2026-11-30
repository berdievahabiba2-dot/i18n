import { defineRouting } from 'next-intl/routing';
import { createNavigation } from 'next-intl/navigation';

export const routing = defineRouting({
  locales: ['tg', 'ru', 'en'],
  defaultLocale: 'tg',
});

// Link ва usePathname-и махсус, ки забонро худаш мегирад
export const { Link, usePathname, useRouter } = createNavigation(routing);