import { useTranslation } from 'react-i18next';
import { SEO } from '@/components/common/SEO';
import { PageHeader } from '@/components/common/PageHeader';
import { PortfolioGrid } from '@/components/sections/PortfolioGrid';
import { FinalCTA } from '@/components/sections/FinalCTA';
import { Section } from '@/components/ui/Section';

export default function Projects() {
  const { t } = useTranslation();

  return (
    <>
      <SEO title={t('seo.projects.title')} description={t('seo.projects.desc')} path="/projetos" />
      <PageHeader
        eyebrow={t('portfolio.eyebrow')}
        title={t('portfolio.title')}
        subtitle={t('portfolio.subtitle')}
        highlight={t('portfolio.title').split(' ').slice(-2).join(' ')}
      />
      <Section>
        <PortfolioGrid filterable />
      </Section>
      <FinalCTA />
    </>
  );
}
