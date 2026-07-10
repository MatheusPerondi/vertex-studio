import { useTranslation } from 'react-i18next';
import { ArrowLeft } from 'lucide-react';
import { SEO } from '@/components/common/SEO';
import { Button } from '@/components/ui/Button';
import { ROUTES } from '@/lib/constants';

export default function NotFound() {
  const { t } = useTranslation();

  return (
    <>
      <SEO title="404 — Vertex Studio" description={t('notFound.subtitle')} path="/404" />
      <section className="container-px flex min-h-[70vh] flex-col items-center justify-center gap-6 py-24 text-center">
        <span className="font-display text-8xl font-extrabold heading-gradient sm:text-9xl">404</span>
        <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">
          {t('notFound.title')}
        </h1>
        <p className="max-w-md text-muted">{t('notFound.subtitle')}</p>
        <Button to={ROUTES.home} size="lg" className="mt-2">
          <ArrowLeft className="h-4 w-4" />
          {t('notFound.back')}
        </Button>
      </section>
    </>
  );
}
