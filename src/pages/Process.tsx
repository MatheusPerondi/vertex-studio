import { useTranslation } from 'react-i18next';
import { SEO } from '@/components/common/SEO';
import { PageHeader } from '@/components/common/PageHeader';
import { ProcessTimeline } from '@/components/sections/ProcessTimeline';
import { Benefits } from '@/components/sections/Benefits';
import { FinalCTA } from '@/components/sections/FinalCTA';

export default function Process() {
  const { t } = useTranslation();

  return (
    <>
      <SEO title={t('seo.process.title')} description={t('seo.process.desc')} path="/processo" />
      <PageHeader
        eyebrow={t('process.eyebrow')}
        title={t('process.title')}
        subtitle={t('process.subtitle')}
      />
      <ProcessTimeline />
      <Benefits />
      <FinalCTA />
    </>
  );
}
