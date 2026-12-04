import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { FloatingAssistant } from '../../features/ai/components/FloatingAssistant';
import { ScrollProgressBar, ScrollToTopButton } from '../animation/ScrollMotion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface PageContainerProps {
  children: React.ReactNode;
  showFooter?: boolean;
  noTopPadding?: boolean;
  className?: string;
}

export const PageContainer: React.FC<PageContainerProps> = ({
  children,
  showFooter = true,
  noTopPadding = false,
  className = '',
}) => {
  const { pathname, hash } = useLocation();
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash, prefersReduced]);

  return (
    <div
      className={`min-h-screen flex flex-col ${
        className ? className : 'bg-white text-slate-900'
      }`}
    >
      <ScrollProgressBar />
      <Navbar />

      <main className={`flex-1 ${noTopPadding ? '' : 'pt-24 sm:pt-28'}`}>
        {prefersReduced ? (
          children
        ) : (
          <motion.div
            key={pathname}
            initial={{ opacity: 0.01 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            {children}
          </motion.div>
        )}
      </main>

      {showFooter && <Footer />}

      <ScrollToTopButton />

      {/* Persistent Floating Assistant launcher and drawer */}
      <FloatingAssistant />
    </div>
  );
};
