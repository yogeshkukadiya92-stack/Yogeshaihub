import { useEffect, useState } from 'react';
import { motion as Motion, AnimatePresence, MotionConfig, useReducedMotion } from 'framer-motion';
import { MessageCircle, ArrowUp, Settings } from 'lucide-react';

import { SiteDataProvider, useSiteData } from './context/SiteDataContext';
import Nav from './components/Nav';
import Reveal from './components/Reveal';
import ScrollProgress from './components/ScrollProgress';
import Hero from './components/Hero';
import LatestPosts from './components/LatestPosts';
import Departments from './components/Departments';
import Portfolio from './components/Portfolio';
import Founder from './components/Founder';
import FAQ from './components/FAQ';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import AdminPanel from './components/AdminPanel';

/* ─── Sticky WhatsApp + Scroll-to-top ─── */
function StickyActions() {
  const reducedMotion = useReducedMotion();
  const [showScrollTop, setShowScrollTop] = useState(false);
  const { siteData } = useSiteData();
  const whatsappHref = `https://wa.me/${siteData.contact.whatsapp}?text=${encodeURIComponent('Hi Yogesh, I would like to know more about Business, Products or Academy.')}`;

  useEffect(() => {
    const handler = () => setShowScrollTop(window.scrollY > 600);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <div className="sticky-actions fixed bottom-6 right-6 z-50 flex flex-col gap-3 items-end">
      <AnimatePresence>
        {showScrollTop && (
          <Motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' })}
            className="w-10 h-10 rounded-xl bg-[#0d1524] border border-white/[0.08] flex items-center justify-center text-slate-400 hover:text-white hover:border-white/20 transition-all shadow-lg"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-4 h-4" />
          </Motion.button>
        )}
      </AnimatePresence>

      <Motion.a
        href={whatsappHref}
        target="_blank"
        rel="noreferrer"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="flex items-center gap-2 px-4 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white font-semibold shadow-xl shadow-emerald-500/30 transition-colors text-sm"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-4 h-4" />
        <span className="hidden sm:inline">Chat on WhatsApp</span>
      </Motion.a>
    </div>
  );
}

/* ─── Admin trigger button (hidden in footer area) ─── */
function AdminTrigger({ onOpen }) {
  return (
    <button
      onClick={onOpen}
      title="Open Admin Panel"
      aria-label="Open Admin Panel"
      className="admin-trigger fixed bottom-6 left-6 z-50 w-9 h-9 rounded-xl bg-[#0d1524] border border-white/[0.06] flex items-center justify-center text-slate-700 hover:text-slate-400 hover:border-white/10 transition-all"
    >
      <Settings className="w-4 h-4" />
    </button>
  );
}

/* ─── Main site content (inside provider) ─── */
function SiteContent() {
  const [adminOpen, setAdminOpen] = useState(false);
  const { siteData } = useSiteData();
  const theme = siteData.theme || {};

  // Keyboard shortcut: Ctrl+Shift+A
  useEffect(() => {
    const handler = (e) => {
      if (e.ctrlKey && e.shiftKey && e.key === 'A') setAdminOpen(true);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  return (
    <div
      className="studio-site min-h-screen"
      data-site-theme
      style={{
        '--site-primary': theme.primary || '#ba4a29',
        '--site-secondary': theme.secondary || '#a33e22',
        '--site-accent': theme.accent || '#d89d69',
        '--site-bg': theme.background || '#f6f4ee',
        backgroundColor: theme.background || '#f6f4ee',
      }}
    >

      <ScrollProgress />
      <a href="#main-content" className="skip-link">Skip to content</a>
      {/* Navigation */}
      <Nav />

      {/* Main content */}
      <main id="main-content">
        <Hero />
        <Reveal><Departments /></Reveal>
        <LatestPosts />
        <Reveal><Portfolio /></Reveal>
        <Reveal><Founder /></Reveal>
        <Reveal><FAQ /></Reveal>
        <Reveal><FinalCTA /></Reveal>
      </main>

      <Footer />

      {/* Sticky actions */}
      <StickyActions />


      {/* Admin trigger (hidden gear icon, bottom-left) */}
      <AdminTrigger onOpen={() => setAdminOpen(true)} />

      {/* Admin panel slide-in */}
      <AnimatePresence>
        {adminOpen && <AdminPanel onClose={() => setAdminOpen(false)} />}
      </AnimatePresence>
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SiteDataProvider>
        <SiteContent />
      </SiteDataProvider>
    </MotionConfig>
  );
}
