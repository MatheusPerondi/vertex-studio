import { useTranslation } from 'react-i18next';
import { Clock, MessageCircle, Mail, FileCheck2 } from 'lucide-react';
import { SEO } from '@/components/common/SEO';
import { PageHeader } from '@/components/common/PageHeader';
import { Section } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { ContactForm } from '@/components/sections/ContactForm';
import { SITE, whatsappLink } from '@/lib/constants';
import { useLang } from '@/hooks/useLang';

export default function Contact() {
  const { t } = useTranslation();
  const { lang } = useLang();

  const infoItems = [
    { icon: Clock, title: t('contact.info.responseTitle'), desc: t('contact.info.responseDesc') },
    { icon: FileCheck2, title: t('contact.info.quoteTitle'), desc: t('contact.info.quoteDesc') },
  ];

  return (
    <>
      <SEO title={t('seo.contact.title')} description={t('seo.contact.desc')} path="/contato" />
      <PageHeader
        eyebrow={t('contact.eyebrow')}
        title={t('contact.title')}
        subtitle={t('contact.subtitle')}
      />

      <Section>
        <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[1fr_1.2fr]">
          <Reveal direction="right" className="order-2 lg:order-1">
            <div className="flex h-full flex-col gap-4">
              <h2 className="font-display text-xl font-semibold text-white">
                {t('contact.info.title')}
              </h2>

              <a
                href={whatsappLink(lang)}
                target="_blank"
                rel="noopener noreferrer"
                className="group card-surface flex items-center gap-4 p-5 transition-all hover:border-primary/30 hover:shadow-glow"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#25D366]/15 text-[#25D366]">
                  <MessageCircle className="h-6 w-6" />
                </span>
                <div className="flex flex-col">
                  <span className="font-semibold text-white">{t('contact.info.whatsappTitle')}</span>
                  <span className="text-sm text-muted">{SITE.whatsappDisplay}</span>
                </div>
              </a>

              <a
                href={`mailto:${SITE.email}`}
                className="group card-surface flex items-center gap-4 p-5 transition-all hover:border-primary/30 hover:shadow-glow"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/15 text-primary">
                  <Mail className="h-6 w-6" />
                </span>
                <div className="flex flex-col">
                  <span className="font-semibold text-white">{t('contact.info.emailTitle')}</span>
                  <span className="text-sm text-muted">{SITE.email}</span>
                </div>
              </a>

              {infoItems.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="card-surface flex items-start gap-4 p-5">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-primary">
                    <Icon className="h-6 w-6" />
                  </span>
                  <div className="flex flex-col gap-0.5">
                    <span className="font-semibold text-white">{title}</span>
                    <span className="text-sm leading-relaxed text-muted">{desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal direction="left" className="order-1 lg:order-2">
            <ContactForm />
          </Reveal>
        </div>
      </Section>
    </>
  );
}
