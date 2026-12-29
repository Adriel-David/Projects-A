import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import HandDrawnDoodles from './components/HandDrawnDoodles';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTopButton from './components/ScrollToTopButton';

// Pages
import HomePage from './pages/HomePage';
import BookingPage from './pages/BookingPage';
import HeritagePage from './pages/HeritagePage';
import ContactPage from './pages/ContactPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>(() => {
    const hash = window.location.hash.replace('#', '');
    if (['home', 'booking', 'heritage', 'contact'].includes(hash)) {
      return hash;
    }
    return 'home';
  });

  const [selectedServiceId, setSelectedServiceId] = useState<string>('signature-package');

  // Handle page navigation
  const handleNavigate = (page: string, serviceId?: string) => {
    if (serviceId) {
      setSelectedServiceId(serviceId);
    }
    setCurrentPage(page);
    window.location.hash = page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Sync hash changes from browser back/forward buttons
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (['home', 'booking', 'heritage', 'contact'].includes(hash)) {
        setCurrentPage(hash);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return (
    <div className="min-h-screen bg-[#141414] text-[#F9F6F0] bg-grain font-sans relative flex flex-col justify-between overflow-x-hidden">
      
      {/* Background Vintage Vector Doodles */}
      <HandDrawnDoodles />

      <div>
        {/* Sticky Header with 4 Page Navigation Tabs */}
        <Header activePage={currentPage} onNavigate={handleNavigate} />

        {/* Main Pages Container with Smooth Animated Fade Transitions */}
        <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
            >
              {currentPage === 'home' && (
                <HomePage onNavigate={handleNavigate} />
              )}

              {currentPage === 'booking' && (
                <BookingPage 
                  selectedServiceId={selectedServiceId} 
                  onBookingConfirmed={(ref) => console.log('Booking confirmed ref:', ref)} 
                />
              )}

              {currentPage === 'heritage' && (
                <HeritagePage onNavigate={handleNavigate} />
              )}

              {currentPage === 'contact' && (
                <ContactPage />
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Floating Scroll to Top Button */}
      <ScrollToTopButton />
    </div>
  );
}
