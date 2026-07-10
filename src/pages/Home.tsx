import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SEO } from '@/components/common/SEO';
import { Hero } from '@/components/sections/Hero';
import { TrustBar } from '@/components/sections/TrustBar';
import { Benefits } from '@/components/sections/Benefits';
import { ProcessTimeline } from '@/components/sections/ProcessTimeline';
import { Commitments } from '@/components/sections/Commitments';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { PortfolioGrid } from '@/components/sections/PortfolioGrid';
import { FAQ } from '@/components/sections/FAQ';
import { FinalCTA } from '@/components/sections/FinalCTA';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SITE } from '@/lib/constants';
import { ROUTES } from '@/lib/constants';

export default function Home() {
  const { t } = useTranslation();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: SITE.name,
    description: t('seo.home.desc'),
    url: SITE.url,
    email: SITE.email,
    areaServed: 'BR',
    slogan: t('brand.tagline'),
  };

  return (
    <>
      <SEO title={t('seo.home.title')} description={t('seo.home.desc')} path="/" jsonLd={jsonLd} />

      <Hero />
      <TrustBar />
      <Benefits />
      <ServicesSection limit={3} />

      <Section id="portfolio-preview" glow>
        <div className="flex flex-col items-center gap-4">
          <SectionHeading
            eyebrow={t('portfolio.eyebrow')}
            title={t('portfolio.title')}
            subtitle={t('portfolio.subtitle')}
          />
        </div>
        <div className="mt-14">
          <PortfolioGrid limit={6} />
        </div>
        <div className="mt-10 flex justify-center">
          <Link
            to={ROUTES.projects}
            className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-all hover:border-primary/40 hover:bg-white/10"
          >
            {t('cta.seeAllProjects')}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </Section>

      <ProcessTimeline />
      <Commitments />
      <FAQ />
      <FinalCTA />
    </>
  );
}
