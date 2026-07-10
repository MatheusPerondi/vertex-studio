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
        <div className="relative flex h-14 w-14 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03]">
          <svg viewBox="0 0 64 64" className="relative h-8 w-8">
            <motion.path
              d="M11 48 L32 15 L53 48"
              fill="none"
              stroke="#FAFAFA"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.8, ease: 'easeInOut' }}
            />
            <motion.path
              d="M24 48 L32 35 L40 48"
              fill="none"
              stroke="#FAFAFA"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.45"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.6, delay: 0.3, ease: 'easeInOut' }}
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
