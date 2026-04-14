'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '@/components/salon/Navbar';
import Footer from '@/components/salon/Footer';
import HeroSection from '@/components/salon/HeroSection';
import FeaturedServices from '@/components/salon/FeaturedServices';
import TestimonialsSection from '@/components/salon/TestimonialsSection';
import CTASection from '@/components/salon/CTASection';
import ServicesPage from '@/components/salon/ServicesPage';
import BookingPage from '@/components/salon/BookingPage';
import AboutPage from '@/components/salon/AboutPage';
import ContactPage from '@/components/salon/ContactPage';

type Page = 'home' | 'services' | 'booking' | 'about' | 'contact';

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
};

export default function Home() {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <>
            <HeroSection onNavigate={setCurrentPage} />
            <FeaturedServices onNavigate={setCurrentPage} />
            <TestimonialsSection onNavigate={setCurrentPage} />
            <CTASection onNavigate={setCurrentPage} />
          </>
        );
      case 'services':
        return <ServicesPage onNavigate={setCurrentPage} />;
      case 'booking':
        return <BookingPage />;
      case 'about':
        return <AboutPage />;
      case 'contact':
        return <ContactPage />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <Navbar currentPage={currentPage} onNavigate={setCurrentPage} />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.4, ease: 'easeInOut' }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer onNavigate={setCurrentPage} />
    </div>
  );
}
