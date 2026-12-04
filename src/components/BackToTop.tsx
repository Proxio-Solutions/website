import { scrollToTarget } from '@/lib/smoothScroll';
import { ArrowUp } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

/** Floating button back to the top, shown once the reader is more than a screen down. */
export default function BackToTop() {
  const { t } = useTranslation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setVisible(window.scrollY > window.innerHeight);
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
  }, []);

  return (
    <button
      type="button"
      onClick={() => scrollToTarget(0)}
      aria-label={t('nav.backToTop')}
      // Out of the tab order while hidden, so keyboard users never land on an invisible button
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      className={`bg-proxio-darker/95 border-proxio-dark-border text-proxio-text-main hover:border-proxio-accent hover:text-proxio-accent fixed right-4 bottom-4 z-40 flex h-11 w-11 items-center justify-center rounded-full border shadow-[0_8px_30px_-12px_rgb(15_23_42/0.25)] backdrop-blur transition-[opacity,translate,color,border-color] duration-300 motion-reduce:transition-none sm:right-6 sm:bottom-6 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
      }`}
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
}
