import { useTranslation } from 'react-i18next';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { SERVICES } from '@/data/services';
import { ServiceCard } from './ServiceCard';

export function ServicesSection({ limit }: { limit?: number }) {
  const { t } = useTranslation();
  const services = limit ? SERVICES.slice(0, limit) : SERVICES;

  return (
    <Section id="services">
      <SectionHeading
        eyebrow={t('services.eyebrow')}
        title={t('services.title')}
        subtitle={t('services.subtitle')}
      />

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, i) => (
          <Reveal key={service.key} delay={(i % 3) * 0.08} className="h-full">
            <ServiceCard service={service} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
