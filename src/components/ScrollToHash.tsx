import { languageFromPath, stripLanguage } from '@/i18n/paths';
import { releasePageAfterLanguageSwitch, scrollToTarget } from '@/lib/smoothScroll';
import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router-dom';

export default function ScrollToHash() {
  const { hash, pathname: fullPathname, key } = useLocation();
  // Switching language (`/about` <-> `/en/about`) keeps the reader where they were
  const pathname = stripLanguage(fullPathname);
  const urlLanguage = languageFromPath(fullPathname);
  const lastLanguage = useRef(urlLanguage);
  const firstLoad = useRef(true);
  const { i18n } = useTranslation();
  const language = i18n.resolvedLanguage;

  // Runs on every navigation (`key`), so a menu link to the section you already
  // jumped to scrolls there again after you have moved away
  useEffect(() => {
    if (lastLanguage.current !== urlLanguage) {
      lastLanguage.current = urlLanguage;
      return;
    }
    // A page opened at an anchor (a shared link, an old URL) jumps straight there;
    // links within the site glide
    const immediate = firstLoad.current;
    firstLoad.current = false;
    if (!hash) {
      scrollToTarget(0, { immediate: true });
      return;
    }
    const id = hash.replace('#', '');
    // A frame later, once App (a parent, whose effects run after this one) has started Lenis:
    // a native smooth scroll begun before that is cut short when Lenis takes over
    let timer = 0;
    const frame = requestAnimationFrame(() => {
      const el = document.getElementById(id);
      if (el) {
        scrollToTarget(el, { immediate });
        return;
      }
      timer = window.setTimeout(() => {
        const late = document.getElementById(id);
        if (late) scrollToTarget(late, { immediate });
      }, 100);
    });
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
    };
  }, [hash, pathname, key, urlLanguage]);

  // i18next switches after the URL does: wait for the new words (and their animations)
  // to be committed before letting the page resize
  useEffect(() => {
    releasePageAfterLanguageSwitch();
  }, [language]);

  return null;
}
