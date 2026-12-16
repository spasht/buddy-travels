import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, useScroll, useReducedMotion } from 'framer-motion';
import { TopContactBar } from '../navigation/TopContactBar';
import { Navbar } from '../navigation/Navbar';
import { Footer } from './Footer';
import { FloatingWhatsApp } from './FloatingWhatsApp';
import { MobileActionBar } from './MobileActionBar';

interface MainLayoutProps {
  children: React.ReactNode;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  const { pathname, hash } = useLocation();
  const { scrollYProgress } = useScroll();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  // Transparent header when sitting atop the full-bleed dark hero on the homepage
  const isHome = pathname === '/';

  return (
    <div className="flex min-h-screen flex-col bg-warmwhite text-ink">
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX: scrollYProgress }}
          className="fixed top-0 left-0 right-0 z-50 h-[3px] origin-left bg-gradient-to-r from-ocean via-teal to-sunset"
        />
      )}
      <TopContactBar />
      <Navbar transparentOnTop={isHome} />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
      <FloatingWhatsApp />
      <MobileActionBar />
    </div>
  );
};
