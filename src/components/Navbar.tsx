import bannerIllustration from '@assets/banner.svg';
import Magnetic from '@components/motion/Magnetic';
import { holdPageForLanguageSwitch, setScrollLocked } from '@/lib/smoothScroll';
import { Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from '@components/LocalizedLink';
import { languageFromPath, localizePath, stripLanguage } from '@/i18n/paths';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import { CONTACT_HREF, NAV_LINKS } from '../config/navigation';

const HIDE_AFTER = 160;

/** Home sections the menu follows while scrolling. Process has no link: it clears the others. */
const SPY_SECTIONS = ['services', 'projects', 'process', 'about', 'contact'];

/** The section whose top has passed 40% of the viewport, or null while the hero is in view. */
function currentSection() {
  let current: string | null = null;
  for (const id of SPY_SECTIONS) {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) current = id;
  }
  return current;
}

/**
 * The contact button, filled everywhere except while the contact section is on screen, where it
 * would only point at what you are reading: there it turns into an outline.
 */
const ctaTone = (isActive: boolean) =>
  isActive
    ? 'border-proxio-accent text-proxio-accent bg-transparent'
    : 'bg-proxio-accent hover:bg-proxio-accent-hover text-proxio-darker border-transparent';

export default function Navbar() {
  const { t } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const menuRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  // The language switch is a link to this same page in the other language
  const otherLanguage = languageFromPath(location.pathname) === 'pt' ? 'en' : 'pt';
  const otherLanguageTo = {
    pathname: localizePath(stripLanguage(location.pathname), otherLanguage),
    search: location.search,
    hash: location.hash,
  };
  const languageLinkProps = {
    to: otherLanguageTo,
    hrefLang: otherLanguage,
    'aria-label': t('nav.switchLanguage'),
    onClick: holdPageForLanguageSwitch,
  };

  // A new page closes the menu and starts with the bar in view
  const [pathname, setPathname] = useState(stripLanguage(location.pathname));
  if (pathname !== stripLanguage(location.pathname)) {
    setPathname(stripLanguage(location.pathname));
    setIsMenuOpen(false);
    setHidden(false);
  }

  // Close menu on outside click
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsMenuOpen(false);
      }
    }
    if (isMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isMenuOpen]);

  // Prevent page scroll when menu is open
  useEffect(() => {
    setScrollLocked(isMenuOpen);
    return () => setScrollLocked(false);
  }, [isMenuOpen]);

  // Glass background once scrolled, hide on scroll down / show on scroll up, reading progress
  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(y > 8);
      setActiveSection(currentSection());
      if (Math.abs(y - lastY) > 4) setHidden(y > lastY && y > HIDE_AFTER);
      lastY = y;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, [location.pathname]);

  const isHidden = hidden && !isMenuOpen;
  // Section links light up with the scroll; a page link (Insights) while you are on that page
  const isActive = (link: (typeof NAV_LINKS)[number]) =>
    link.section ? activeSection === link.section : pathname.startsWith(link.href);
  const contactActive = activeSection === 'contact';

  return (
    <nav
      ref={menuRef}
      className={`sticky top-0 z-50 border-b transition-[translate,background-color,border-color,box-shadow] duration-500 ease-out [view-transition-name:site-nav] motion-reduce:transition-none ${
        scrolled || isMenuOpen
          ? 'bg-proxio-darker/95 border-proxio-dark-border shadow-[0_8px_30px_-12px_rgb(15_23_42/0.12)]'
          : 'bg-proxio-darker border-transparent'
      } ${isHidden ? '-translate-y-full' : 'translate-y-0'}`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          {/* Home link and, on the home page, the way back to the top */}
          <Link viewTransition={pathname !== '/'} to="/" className="flex shrink-0 items-center">
            <img
              src={bannerIllustration}
              alt="Proxio Solutions"
              // The SVG's own size: reserves the logo's space before it loads
              width={1456}
              height={412}
              className="h-10 w-auto opacity-90"
            />
          </Link>

          {/* Desktop nav links */}
          <div className="hidden space-x-6 md:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.translationKey}
                to={link.href}
                aria-current={isActive(link) ? (link.section ? 'location' : 'page') : undefined}
                className={`nav-link relative px-3 py-2 text-sm font-medium transition-colors ${
                  isActive(link)
                    ? 'text-proxio-accent is-active'
                    : 'text-proxio-text-main hover:text-proxio-accent'
                }`}
              >
                {t(link.translationKey)}
              </Link>
            ))}
          </div>

          {/* Desktop CTA + language toggle */}
          <div className="hidden items-center space-x-4 md:flex">
            <Magnetic strength={0.25}>
              <Link
                to={CONTACT_HREF}
                className={`${ctaTone(contactActive)} block rounded-md border px-5 py-2 text-sm font-bold transition-colors`}
              >
                {t('nav.cta')}
              </Link>
            </Magnetic>

            <RouterLink
              {...languageLinkProps}
              className="text-proxio-text-muted hover:text-proxio-text-main font-mono text-xs font-medium uppercase transition-colors"
            >
              {otherLanguage.toUpperCase()}
            </RouterLink>
          </div>

          {/* Mobile hamburger button */}
          <button
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label={isMenuOpen ? t('nav.closeMenu') : t('nav.openMenu')}
            aria-expanded={isMenuOpen}
            className="text-proxio-text-main hover:text-proxio-accent flex items-center justify-center rounded-md p-2 transition-colors md:hidden"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Reading progress */}
      <div
        ref={progressRef}
        className="bg-proxio-accent absolute bottom-[-1px] left-0 h-[2px] w-full origin-left"
        style={{ transform: 'scaleX(0)' }}
        aria-hidden="true"
      />

      {/* Mobile menu drawer */}
      <div
        className={`border-proxio-dark-border overflow-hidden border-t transition-all duration-300 ease-in-out md:hidden ${
          isMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 border-transparent opacity-0'
        }`}
      >
        <div className="mx-auto max-w-7xl space-y-1 px-4 pt-3 pb-6 sm:px-6">
          {NAV_LINKS.map((link, i) => (
            <Link
              key={link.translationKey}
              to={link.href}
              onClick={() => setIsMenuOpen(false)}
              aria-current={isActive(link) ? (link.section ? 'location' : 'page') : undefined}
              style={{ transitionDelay: isMenuOpen ? `${i * 40}ms` : '0ms' }}
              className={`hover:bg-proxio-dark-border flex items-center gap-3 rounded-md px-4 py-3 text-base font-medium transition-[color,background-color,opacity,translate] duration-300 ${
                isMenuOpen ? 'translate-y-0 opacity-100' : '-translate-y-2 opacity-0'
              } ${isActive(link) ? 'text-proxio-accent' : 'text-proxio-text-main hover:text-proxio-accent'}`}
            >
              <span className="text-proxio-text-muted font-mono text-xs">0{i + 1}</span>
              {t(link.translationKey)}
            </Link>
          ))}

          <div className="border-proxio-dark-border mt-4 flex items-center justify-between gap-4 border-t pt-4">
            <Link
              to={CONTACT_HREF}
              onClick={() => setIsMenuOpen(false)}
              className={`${ctaTone(contactActive)} flex-1 rounded-md border px-5 py-3 text-center text-sm font-bold transition-colors`}
            >
              {t('nav.cta')}
            </Link>

            <RouterLink
              {...languageLinkProps}
              onClick={(event) => {
                holdPageForLanguageSwitch(event);
                setIsMenuOpen(false);
              }}
              className="text-proxio-text-muted hover:text-proxio-text-main border-proxio-dark-border rounded-md border px-4 py-3 font-mono text-sm font-medium uppercase transition-colors"
            >
              {otherLanguage.toUpperCase()}
            </RouterLink>
          </div>
        </div>
      </div>
    </nav>
  );
}
