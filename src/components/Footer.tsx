import { Compass, Phone, ArrowUp } from 'lucide-react';
import { BRAND_INFO, LOCATION_INFO } from '../data/barberData';

interface FooterProps {
  onNavigate?: (page: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNav = (page: string) => {
    if (onNavigate) {
      onNavigate(page);
      scrollToTop();
    }
  };

  return (
    <footer className="bg-[#0A0A0A] text-[#A09885] font-sans text-xs border-t border-[#222222] relative z-10 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">

        {/* Top Footer Row */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-b border-[#1F1F1F] pb-8">

          <button
            onClick={() => handleNav('home')}
            className="flex items-center gap-3 text-left group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-full border border-[#C5A059]/40 bg-[#141414] flex items-center justify-center text-[#C5A059] group-hover:border-[#C5A059] transition-colors">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <span className="font-serif text-xl font-bold text-[#F9F6F0] block group-hover:text-[#C5A059] transition-colors">
                {BRAND_INFO.name}
              </span>
              <span className="text-[10px] tracking-[0.2em] uppercase text-[#C5A059] block">
                {BRAND_INFO.foundedYear} • {LOCATION_INFO.address}
              </span>
            </div>
          </button>

          <div className="flex flex-wrap items-center gap-6 text-xs text-[#D4C5A9]">
            <button onClick={() => handleNav('home')} className="hover:text-[#C5A059] transition-colors cursor-pointer">
              Home
            </button>
            <button onClick={() => handleNav('booking')} className="hover:text-[#C5A059] transition-colors cursor-pointer">
              Book Appointment
            </button>
            <button onClick={() => handleNav('heritage')} className="hover:text-[#C5A059] transition-colors cursor-pointer">
              Our Story
            </button>
            <button onClick={() => handleNav('contact')} className="hover:text-[#C5A059] transition-colors cursor-pointer">
              Contact & Hours
            </button>
          </div>

        </div>

        {/* Bottom Footer Info */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#777]">
          <div>
            <p>© 2026 {BRAND_INFO.name}. All rights reserved.</p>
            <p className="mt-0.5">5 minutes walk from Central Station in Anytown.</p>
          </div>

          <div className="flex items-center gap-4">
            <a href={`tel:${LOCATION_INFO.phoneFormatted}`} className="hover:text-[#C5A059] flex items-center gap-1">
              <Phone className="w-3 h-3" /> {LOCATION_INFO.phone}
            </a>
            <span>•</span>
            <button
              onClick={scrollToTop}
              className="hover:text-[#C5A059] flex items-center gap-1 transition-colors cursor-pointer"
            >
              Back to Top <ArrowUp className="w-3 h-3" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
