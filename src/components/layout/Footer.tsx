import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Mail, MessageCircle, Instagram, Linkedin } from 'lucide-react';
import { ROUTES, SITE, SOCIAL, whatsappLink } from '@/lib/constants';
import { useLang } from '@/hooks/useLang';
import { Logo } from './Logo';
import { Button } from '@/components/ui/Button';

const NAV_LINKS = [
  { key: 'nav.home', to: ROUTES.home },
  { key: 'nav.projects', to: ROUTES.projects },
  { key: 'nav.services', to: ROUTES.services },
  { key: 'nav.process', to: ROUTES.process },
  { key: 'nav.about', to: ROUTES.about },
  { key: 'nav.contact', to: ROUTES.contact },
];

const SERVICE_KEYS = ['landing', 'institutional', 'redesign', 'seo', 'hosting', 'maintenance'];

export function Footer() {
  const { t } = useTranslation();
  const { lang } = useLang();
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-10 border-t border-white/10 bg-surface/40">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      <div className="container-px py-14">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="flex flex-col gap-4">
            <Logo />
            <p className="max-w-xs text-sm leading-relaxed text-muted">
              {t('footer.tagline')}
            </p>
            <div className="flex items-center gap-2 pt-1">
              <SocialLink href={SOCIAL.instagram} label="Instagram">
                <Instagram className="h-4 w-4" />
              </SocialLink>
              <SocialLink href={SOCIAL.linkedin} label="LinkedIn">
                <Linkedin className="h-4 w-4" />
              </SocialLink>
              <SocialLink href={whatsappLink(lang)} label="WhatsApp">
                <MessageCircle className="h-4 w-4" />
              </SocialLink>
            </div>
          </div>

          <FooterCol title={t('footer.navTitle')}>
            {NAV_LINKS.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-sm text-muted transition-colors hover:text-white">
                  {t(l.key)}
                </Link>
              </li>
            ))}
          </FooterCol>

          <FooterCol title={t('footer.servicesTitle')}>
            {SERVICE_KEYS.map((key) => (
              <li key={key}>
                <Link to={ROUTES.services} className="text-sm text-muted transition-colors hover:text-white">
                  {t(`services.items.${key}.title`)}
                </Link>
              </li>
            ))}
          </FooterCol>

          <div className="flex flex-col gap-4">
            <h3 className="text-sm font-semibold text-white">{t('footer.contactTitle')}</h3>
            <a
              href={`mailto:${SITE.email}`}
              className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-white"
            >
              <Mail className="h-4 w-4" /> {SITE.email}
            </a>
            <a
              href={whatsappLink(lang)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-white"
            >
              <MessageCircle className="h-4 w-4" /> {SITE.whatsappDisplay}
            </a>
            <Button to={ROUTES.contact} size="sm" className="mt-1 w-fit">
              {t('footer.cta')}
            </Button>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-subtle sm:flex-row">
          <p>© {year} {SITE.name}. {t('footer.rights')}</p>
          <p>{t('footer.madeWith')}</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-4">
      <h3 className="text-sm font-semibold text-white">{title}</h3>
      <ul className="flex flex-col gap-2.5">{children}</ul>
    </div>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-muted transition-all hover:border-primary/40 hover:text-white"
    >
      {children}
    </a>
  );
}
