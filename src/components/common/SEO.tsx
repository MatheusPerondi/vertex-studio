import { Helmet } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';
import { SITE } from '@/lib/constants';

interface SEOProps {
  title: string;
  description: string;
  /** Path only, e.g. "/projetos". */
  path?: string;
  image?: string;
  type?: 'website' | 'article';
  /** Optional JSON-LD structured data. */
  jsonLd?: Record<string, unknown>;
}

export function SEO({
  title,
  description,
  path = '/',
  image = '/og-image.svg',
  type = 'website',
  jsonLd,
}: SEOProps) {
  const { i18n } = useTranslation();
  const url = `${SITE.url}${path}`;
  const locale = i18n.resolvedLanguage === 'en' ? 'en_US' : 'pt_BR';

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
      <link rel="canonical" href={url} />
      <html lang={i18n.resolvedLanguage === 'en' ? 'en' : 'pt-BR'} />

      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={SITE.name} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={`${SITE.url}${image}`} />
      <meta property="og:locale" content={locale} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={`${SITE.url}${image}`} />

      {jsonLd && (
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      )}
    </Helmet>
  );
}
