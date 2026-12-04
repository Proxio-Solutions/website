import { CONTACT_EMAIL } from '@/config/links';
import AboutSection from '@components/home/AboutSection';
import ContactSection from '@components/home/ContactSection';
import HeroSection from '@components/home/HeroSection';
import ProcessTimeline from '@components/home/ProcessTimeline';
import ProjectsSection from '@components/home/ProjectsSection';
import ServicesSection from '@components/home/ServicesSection';
import SEO, { BASE_URL, SITE_NAME } from '@components/SEO';
import { localizePath } from '@/i18n/paths';
import { useTranslation } from 'react-i18next';

export default function Home() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language === 'en' ? 'en' : 'pt';

  // Tells search engines that "Proxio" and "Proxio Solutions" are this organisation and site,
  // so brand searches show the site name and can build a knowledge panel.
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${BASE_URL}/#organization`,
        name: SITE_NAME,
        alternateName: 'Proxio',
        url: `${BASE_URL}/`,
        logo: `${BASE_URL}/web-app-manifest-512x512.png`,
        email: CONTACT_EMAIL,
        description: t('home.seo.description'),
      },
      {
        '@type': 'WebSite',
        '@id': `${BASE_URL}/#website`,
        name: SITE_NAME,
        alternateName: 'Proxio',
        url: `${BASE_URL}${localizePath('/', lang)}`,
        inLanguage: lang === 'en' ? 'en' : 'pt-PT',
        publisher: { '@id': `${BASE_URL}/#organization` },
      },
    ],
  };

  return (
    <>
      <SEO title={t('home.seo.title')} description={t('home.seo.description')} exactTitle />
      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>

      {/* The whole site in one scroll; the menu links jump to each section by its id */}
      <main>
        <HeroSection />
        <ServicesSection index="01" />
        <ProjectsSection index="02" />
        <ProcessTimeline index="03" />
        <AboutSection index="04" />
        <ContactSection index="05" />
      </main>
    </>
  );
}
