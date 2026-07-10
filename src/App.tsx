import { Suspense, lazy, useEffect, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Layout } from '@/components/layout/Layout';
import { LoadingScreen } from '@/components/common/LoadingScreen';
import { ROUTES } from '@/lib/constants';

// Code-splitting: each page is its own chunk.
const Home = lazy(() => import('@/pages/Home'));
const Projects = lazy(() => import('@/pages/Projects'));
const ProjectDetail = lazy(() => import('@/pages/ProjectDetail'));
const Services = lazy(() => import('@/pages/Services'));
const Process = lazy(() => import('@/pages/Process'));
const About = lazy(() => import('@/pages/About'));
const Contact = lazy(() => import('@/pages/Contact'));
const DemoLanding = lazy(() => import('@/pages/DemoLanding'));
const NotFound = lazy(() => import('@/pages/NotFound'));

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence>{loading && <LoadingScreen />}</AnimatePresence>

      <Suspense fallback={<div className="min-h-screen" aria-hidden />}>
        <Routes>
          {/* Standalone demo landing pages — no Vertex chrome. */}
          <Route path="/demos/:slug" element={<DemoLanding />} />

          <Route element={<Layout />}>
            <Route path={ROUTES.home} element={<Home />} />
            <Route path={ROUTES.projects} element={<Projects />} />
            <Route path="/projetos/:slug" element={<ProjectDetail />} />
            <Route path={ROUTES.services} element={<Services />} />
            <Route path={ROUTES.process} element={<Process />} />
            <Route path={ROUTES.about} element={<About />} />
            <Route path={ROUTES.contact} element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </>
  );
}
