import { insightsEnabled } from './features';

/**
 * Menu and footer links. The home page holds every section, so most links are anchors on it
 * (`/#services`); `section` is the id the menu highlights while that section is on screen.
 */
export const NAV_LINKS: { translationKey: string; href: string; section?: string }[] = [
  { translationKey: 'nav.services', href: '/#services', section: 'services' },
  { translationKey: 'nav.projects', href: '/#projects', section: 'projects' },
  { translationKey: 'nav.about', href: '/#about', section: 'about' },
  // Hidden until the first article is published
  ...(insightsEnabled ? [{ translationKey: 'nav.insights', href: '/insights' }] : []),
];

/** The contact section, where the menu's call to action and every "start a project" link lead. */
export const CONTACT_HREF = '/#contact';

/**
 * Pages that became sections of the home page, by their old path. Those URLs were live and may
 * be shared or indexed, so they keep working: the build writes a redirect page at each one
 * (scripts/prerender.mjs) and the client rewrites them on load (src/main.tsx).
 */
export const MERGED_PAGES: Record<string, string> = {
  '/about': 'about',
  '/services': 'services',
  '/projects': 'projects',
  '/contact': 'contact',
};
