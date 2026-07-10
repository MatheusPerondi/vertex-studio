import { Outlet, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { WhatsAppFloat } from './WhatsAppFloat';
import { ScrollToTop } from './ScrollToTop';

/** Shared shell: fixed navbar, animated page transitions, footer and floating CTA. */
export function Layout() {
  const location = useLocation();

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip">
      {/* Ambient background */}
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 bg-noise">
        <div className="absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-white/[0.025] blur-[160px]" />
      </div>

      <ScrollToTop />
      <Navbar />

      <main id="main" className="flex-1 pt-16">
        {/*
          Fade each page in on mount (keyed by pathname). No exit animation and
          no AnimatePresence — this avoids the blank-screen glitch that happens
          when mode="wait" holds the old tree while a lazy route suspends.
        */}
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <Outlet />
        </motion.div>
      </main>

      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
