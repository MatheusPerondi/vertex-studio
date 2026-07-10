import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

/** Full-screen intro shown on first load, then unmounted by App. */
export function LoadingScreen() {
  const { t } = useTranslation();

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: 'easeInOut' }}
    >
      <div className="pointer-events-none absolute inset-0 bg-grid-glow opacity-60" />
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative flex flex-col items-center gap-6"
      >
        <div className="relative flex h-16 w-16 items-center justify-center">
          <span className="absolute h-full w-full animate-spin-slow rounded-2xl bg-brand-gradient opacity-40 blur-md" />
          <svg viewBox="0 0 64 64" className="relative h-12 w-12">
            <defs>
              <linearGradient id="load" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#3B82F6" />
                <stop offset="1" stopColor="#8B5CF6" />
              </linearGradient>
            </defs>
            <motion.path
              d="M18 16 L32 46 L46 16"
              fill="none"
              stroke="url(#load)"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1, ease: 'easeInOut' }}
            />
          </svg>
        </div>
        <div className="flex flex-col items-center gap-2">
          <span className="font-display text-lg font-bold tracking-tight text-white">
            Vertex Studio
          </span>
          <span className="text-xs uppercase tracking-[0.3em] text-subtle">
            {t('loading.text')}
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
}
