import { useTranslation } from 'react-i18next';
import { SEO } from '@/components/common/SEO';
import { PageHeader } from '@/components/common/PageHeader';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { ProcessTimeline } from '@/components/sections/ProcessTimeline';
import { FAQ } from '@/components/sections/FAQ';
import { FinalCTA } from '@/components/sections/FinalCTA';

export default function Services() {
  const { t } = useTranslation();

  return (
    <>
      <SEO title={t('seo.services.title')} description={t('seo.services.desc')} path="/servicos" />
      <PageHeader
        eyebrow={t('services.eyebrow')}
        title={t('services.title')}
        subtitle={t('services.subtitle')}
      />
      <ServicesSection />
      <ProcessTimeline />
      <FAQ />
      <FinalCTA />
    </>
  );
}
