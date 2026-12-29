import { Star, Calendar, Clock, MapPin, Coffee, ShieldCheck, History, Phone } from 'lucide-react';
import { BRAND_INFO, REVIEWS, LOCATION_INFO } from '../data/barberData';
import heroImg from '../assets/images/stock_hero_interior_1798576333815.jpg';

interface HomePageProps {
  onNavigate: (page: string, serviceId?: string) => void;
}

export default function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className="space-y-16 md:space-y-24 pb-16">

      {/* 1. Hero Section */}
      <section className="relative pt-6 md:pt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Top Info Line */}
          <div className="flex flex-wrap items-center gap-4 mb-6 text-xs font-sans">
            <button
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 text-[#F9F6F0] hover:text-[#C5A059] transition-colors cursor-pointer"
            >
              <span className="flex text-[#C5A059] items-center">
                <Star className="w-3.5 h-3.5 fill-current" />
                <Star className="w-3.5 h-3.5 fill-current" />
                <Star className="w-3.5 h-3.5 fill-current" />
                <Star className="w-3.5 h-3.5 fill-current" />
                <Star className="w-3.5 h-3.5 fill-current" />
              </span>
              <span className="font-semibold tabular-nums">5.0</span>
              <span className="text-[#A09885]">across {BRAND_INFO.reviewCountText} reviews</span>
            </button>

            <span className="text-[#3A3225]" aria-hidden="true">·</span>

            <span className="inline-flex items-center gap-1.5 text-[#C5A059]">
              <MapPin className="w-3.5 h-3.5" />
              {LOCATION_INFO.shortAddress} • {LOCATION_INFO.postalCode}
            </span>
          </div>

          {/* Main Hero Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

            {/* Left Column */}
            <div className="lg:col-span-7 space-y-6">
              <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold text-[#F9F6F0] leading-[1.12] tracking-tight">
                Quality appointments, thoughtful care, and a calm local space.{' '}
                <span className="text-[#C5A059] italic block sm:inline">
                  Right in the heart of Anytown.
                </span>
              </h1>

              <p className="font-sans text-base sm:text-lg text-[#D4C5A9] max-w-2xl leading-relaxed font-light">
                Replace this placeholder introduction with a brief overview of your business, your approach, and what visitors can expect when booking with {BRAND_INFO.name}.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={() => onNavigate('booking')}
                  className="bg-[#C5A059] hover:bg-[#D8B46B] text-[#141414] font-sans font-semibold text-base px-7 py-3.5 rounded-sm transition-all duration-200 shadow-xl hover:shadow-[#C5A059]/25 hover:-translate-y-0.5 flex items-center gap-2 cursor-pointer"
                >
                  <Calendar className="w-5 h-5" />
                  Book an Appointment
                </button>

                <button
                  onClick={() => onNavigate('heritage')}
                  className="bg-[#1A1A1A] hover:bg-[#242424] text-[#F9F6F0] border border-[#3A3A3A] hover:border-[#C5A059]/60 font-sans font-medium text-base px-6 py-3.5 rounded-sm transition-all duration-200 flex items-center gap-2 cursor-pointer"
                >
                  <History className="w-4 h-4 text-[#C5A059]" />
                  Read Our Story
                </button>
              </div>

              {/* Highlights Grid */}
              <div className="pt-6 grid grid-cols-2 sm:grid-cols-3 gap-4 border-t border-[#262626]">
                <div className="flex items-start gap-2.5">
                  <Coffee className="w-4 h-4 text-[#C5A059] mt-0.5 shrink-0" />
                  <div>
                    <h4 className="text-xs font-sans font-semibold text-[#F9F6F0]">Refreshments</h4>
                    <p className="text-[11px] text-[#A09885]">Complimentary on arrival</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#C5A059] mt-0.5 shrink-0" />
                  <div>
                    <h4 className="text-xs font-sans font-semibold text-[#F9F6F0]">Unhurried Visits</h4>
                    <p className="text-[11px] text-[#A09885]">30 to 50 min sessions</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 col-span-2 sm:col-span-1">
                  <ShieldCheck className="w-4 h-4 text-[#C5A059] mt-0.5 shrink-0" />
                  <div>
                    <h4 className="text-xs font-sans font-semibold text-[#F9F6F0]">Dependable Care</h4>
                    <p className="text-[11px] text-[#A09885]">Consistent every visit</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Image Feature Card */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-sm overflow-hidden border border-[#3A3225] shadow-2xl group bg-[#121212]">
                <img
                  src={heroImg}
                  alt="Minimalist modern studio lounge interior"
                  className="w-full h-[380px] sm:h-[460px] object-cover filter contrast-[1.03] brightness-95 group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent opacity-80"></div>

                <div className="absolute bottom-4 left-4 right-4 bg-[#141414]/90 backdrop-blur-md p-4 rounded border border-[#C5A059]/30 flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-wider font-sans text-[#C5A059] font-semibold">{LOCATION_INFO.shortAddress}</p>
                    <p className="font-serif text-sm font-bold text-[#F9F6F0]">Welcoming Local Studio</p>
                  </div>
                  <div className="text-right">
                    <span className="inline-block px-2.5 py-1 bg-[#C5A059]/20 text-[#C5A059] text-[11px] font-sans font-semibold rounded border border-[#C5A059]/40">
                      Est. {BRAND_INFO.foundedYear}
                    </span>
                  </div>
                </div>
              </div>

              {/* Decorative Frame */}
              <div className="absolute -bottom-3 -right-3 w-20 h-20 border-r-2 border-b-2 border-[#C5A059]/40 pointer-events-none"></div>
              <div className="absolute -top-3 -left-3 w-20 h-20 border-l-2 border-t-2 border-[#C5A059]/40 pointer-events-none"></div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. Story Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#1A1A1A] border border-[#2D281F] rounded-sm p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
          <div className="space-y-3 max-w-xl z-10">
            <span className="text-xs uppercase tracking-[0.2em] font-sans text-[#C5A059] font-bold block">
              Our Background
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#F9F6F0]">
              Founded by John Doe in {BRAND_INFO.foundedYear}
            </h2>
            <p className="font-sans text-xs sm:text-sm text-[#A09885] leading-relaxed">
              Use this section to share the story behind your space, highlight what sets your team apart, and invite visitors to learn more about your history.
            </p>
            <div className="pt-2">
              <button
                onClick={() => onNavigate('heritage')}
                className="bg-[#C5A059] hover:bg-[#D8B46B] text-[#141414] font-sans font-semibold text-xs px-5 py-2.5 rounded-sm transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <History className="w-4 h-4" />
                Read Our Story
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-3 text-right z-10">
            <div className="bg-[#141414] border border-[#333] p-4 rounded text-center">
              <span className="font-serif text-3xl font-bold text-[#C5A059] block tabular-nums">{BRAND_INFO.foundedYear}</span>
              <span className="text-[11px] font-sans text-[#A09885]">Est. Near Central Station</span>
            </div>
            <div className="bg-[#141414] border border-[#333] p-4 rounded text-center">
              <span className="font-serif text-3xl font-bold text-[#F9F6F0] block tabular-nums">{BRAND_INFO.reviewCount}</span>
              <span className="text-[11px] font-sans text-[#A09885]">Sample Reviews</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Customer Review Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-8">
          <span className="text-xs uppercase tracking-[0.2em] font-sans text-[#C5A059] font-bold block mb-1">
            Testimonials
          </span>
          <h2 className="font-serif text-2xl font-bold text-[#F9F6F0]">
            What Visitors Say
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {REVIEWS.slice(0, 2).map((rev) => (
            <div key={rev.id} className="bg-[#181818] border border-[#2B2822] p-6 rounded-sm space-y-3">
              <div className="flex items-center gap-1 text-[#C5A059]">
                {Array.from({ length: rev.rating }).map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
              <p className="font-sans text-xs sm:text-sm text-[#D4C5A9] italic">"{rev.text}"</p>
              <div className="pt-2 border-t border-[#262626] flex justify-between text-xs text-[#A09885]">
                <span className="font-serif font-bold text-[#F9F6F0]">{rev.author}</span>
                <span>{rev.relativeTime}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Quick Contact Callout */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#0F0F0F] border border-[#222] p-6 rounded-sm flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="font-serif text-lg font-bold text-[#F9F6F0]">Ready to schedule a visit?</h3>
            <p className="text-xs text-[#A09885] mt-0.5">{LOCATION_INFO.address} • Walk-ins & Scheduled Bookings</p>
          </div>
          <div className="flex gap-3">
            <a
              href={`tel:${LOCATION_INFO.phoneFormatted}`}
              className="bg-[#1A1A1A] hover:bg-[#222] text-[#F9F6F0] border border-[#333] text-xs font-semibold px-4 py-2.5 rounded-sm flex items-center gap-1.5"
            >
              <Phone className="w-3.5 h-3.5 text-[#C5A059]" />
              Call Us
            </a>
            <button
              onClick={() => onNavigate('booking')}
              className="bg-[#C5A059] hover:bg-[#D8B46B] text-[#141414] text-xs font-semibold px-5 py-2.5 rounded-sm flex items-center gap-1.5 shadow-md cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5" />
              Book Online
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
