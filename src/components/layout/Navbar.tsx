import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useScrolled } from '@/hooks/useScrolled';
import { ROUTES } from '@/lib/constants';
import { cn } from '@/lib/utils';
import { Logo } from './Logo';
import { LanguageSwitcher } from './LanguageSwitcher';
import { Button } from '@/components/ui/Button';

const NAV_ITEMS = [
  { key: 'nav.home', to: ROUTES.home },
  { key: 'nav.projects', to: ROUTES.projects },
  { key: 'nav.services', to: ROUTES.services },
  { key: 'nav.process', to: ROUTES.process },
  { key: 'nav.about', to: ROUTES.about },
  { key: 'nav.contact', to: ROUTES.contact },
];

export function Navbar() {
  const { t } = useTranslation();
  const scrolled = useScrolled(24);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  // Close the mobile menu on route change.
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="container-px">
        <div
          className={cn(
            'mt-3 flex items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300 sm:px-5',
            scrolled
              ? 'border border-white/10 bg-background/70 shadow-card backdrop-blur-xl'
              : 'border border-transparent bg-transparent'
          )}
        >
          <Logo />

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Principal">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === ROUTES.home}
                className={({ isActive }) =>
                  cn(
                    'rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-200',
                    isActive ? 'text-white' : 'text-muted hover:text-white'
                  )
                }
              >
                {t(item.key)}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <LanguageSwitcher className="hidden sm:inline-flex" />
            <Button to={ROUTES.contact} size="sm" className="hidden md:inline-flex">
              {t('nav.quote')}
            </Button>
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white lg:hidden"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? t('nav.close') : t('nav.menu')}
              aria-expanded={open}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 top-0 z-40 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              className="absolute inset-0 bg-background/80 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />
            <motion.nav
              aria-label="Mobile"
              className="absolute inset-x-3 top-20 rounded-2xl border border-white/10 bg-surface/95 p-4 shadow-card backdrop-blur-xl"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
            >
              <div className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === ROUTES.home}
                    className={({ isActive }) =>
                      cn(
                        'rounded-xl px-4 py-3 text-base font-medium transition-colors',
                        isActive ? 'bg-white/5 text-white' : 'text-muted hover:bg-white/5 hover:text-white'
                      )
                    }
                  >
                    {t(item.key)}
                  </NavLink>
                ))}
              </div>
              <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                <LanguageSwitcher />
                <Button to={ROUTES.contact} size="sm">
                  {t('nav.quote')}
                </Button>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
