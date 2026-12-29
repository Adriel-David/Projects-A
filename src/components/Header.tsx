import { useState, useEffect } from 'react';
import { Compass, Calendar, Menu, X, MapPin, Phone } from 'lucide-react';
import { BRAND_INFO, LOCATION_INFO } from '../data/barberData';

interface HeaderProps {
  activePage: string;
  onNavigate: (page: string) => void;
}

export default function Header({ activePage, onNavigate }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (page: string) => {
    setMobileMenuOpen(false);
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'booking', label: 'Book Appointment' },
    { id: 'heritage', label: 'Our Story' },
    { id: 'contact', label: 'Contact & Hours' },
  ];

  return (
    <>
      {/* Top Info Bar */}
      <div className="bg-[#0D0D0D] text-[#C5A059] text-xs font-sans border-b border-[#262626] py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center gap-4 text-[#D4C5A9]">
            <span className="inline-flex items-center gap-1.5 font-medium">
              Open Today Until 7:00 PM
            </span>
            <span className="hidden sm:inline text-[#555]">•</span>
            <span className="hidden sm:inline-flex items-center gap-1 text-[#AAA]">
              <MapPin className="w-3.5 h-3.5 text-[#C5A059]" />
              {LOCATION_INFO.shortAddress}, {LOCATION_INFO.postalCode}
            </span>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <a
              href={`tel:${LOCATION_INFO.phoneFormatted}`}
              className="hover:text-[#F9F6F0] transition-colors flex items-center gap-1.5"
            >
              <Phone className="w-3 h-3 text-[#C5A059]" />
              {LOCATION_INFO.phone}
            </a>
            <span className="text-[#333]">|</span>
            <span className="text-[#C5A059] font-medium hidden md:inline">
              5 Mins from Central Station
            </span>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#141414]/95 backdrop-blur-md shadow-2xl border-b border-[#2A2A2A] py-3'
            : 'bg-[#141414]/90 backdrop-blur-sm py-4 border-b border-[#222222]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">

          {/* Brand Wordmark */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 group text-left cursor-pointer"
          >
            <div className="w-10 h-10 rounded-full border border-[#C5A059]/40 bg-[#1A1A1A] flex items-center justify-center text-[#C5A059] group-hover:border-[#C5A059] transition-colors shadow-md">
              <Compass className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
            </div>
            <div>
              <span className="block font-serif text-xl sm:text-2xl font-bold tracking-tight text-[#F9F6F0] group-hover:text-[#C5A059] transition-colors whitespace-nowrap">
                {BRAND_INFO.name}
              </span>
              <span className="block text-[10px] tracking-[0.2em] uppercase font-sans text-[#A09885] font-semibold -mt-1">
                {BRAND_INFO.tagline}
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-6 font-sans text-xs sm:text-sm font-medium">
            {navItems.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`py-1 relative group cursor-pointer transition-colors whitespace-nowrap ${
                    isActive ? 'text-[#C5A059] font-semibold' : 'text-[#D4C5A9] hover:text-[#C5A059]'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute bottom-0 left-0 h-0.5 bg-[#C5A059] transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  ></span>
                </button>
              );
            })}
          </nav>

          {/* Primary CTA & Mobile Menu Toggle */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => handleNavClick('booking')}
              className="hidden sm:inline-flex items-center gap-2 bg-[#C5A059] hover:bg-[#D8B46B] text-[#141414] font-sans font-semibold text-xs sm:text-sm px-4 sm:px-5 py-2.5 rounded-sm transition-all duration-200 shadow-lg hover:shadow-[#C5A059]/20 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
            >
              <Calendar className="w-4 h-4" />
              Book Now
            </button>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-[#F9F6F0] p-2 hover:text-[#C5A059] transition-colors rounded-sm focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#1A1A1A] border-b border-[#333333] px-4 py-6 space-y-4 animate-in slide-in-from-top duration-200">
            <nav className="flex flex-col space-y-2 font-sans font-medium text-sm">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`text-left py-2.5 border-b border-[#262626] transition-colors ${
                    activePage === item.id ? 'text-[#C5A059] font-bold' : 'text-[#F9F6F0] hover:text-[#C5A059]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <button
              onClick={() => handleNavClick('booking')}
              className="w-full flex items-center justify-center gap-2 bg-[#C5A059] text-[#141414] font-semibold py-3 rounded-sm text-center shadow-md mt-4 cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              Book Appointment
            </button>
          </div>
        )}
      </header>
    </>
  );
}
