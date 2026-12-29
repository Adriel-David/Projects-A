import { MapPin, Phone, MessageSquare, Clock, Navigation, Train, Mail } from 'lucide-react';
import { BRAND_INFO, LOCATION_INFO, OPENING_HOURS } from '../data/barberData';

export default function LocationContact() {
  return (
    <section id="contact" className="py-16 md:py-24 bg-[#141414] relative z-10 border-t border-[#222222]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs uppercase tracking-[0.2em] font-sans text-[#C5A059] font-bold block mb-2">
            Downtown Neighborhood Location
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#F9F6F0]">
            Visit Us or Get in Touch
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#D4C5A9] mt-2 font-light">
            Find us at {LOCATION_INFO.address}, just a 5-minute walk from Central Station.
          </p>
        </div>

        {/* Contact & Hours Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left: Address & Direct Contact Buttons */}
          <div className="lg:col-span-6 space-y-6">

            {/* Address Card */}
            <div className="bg-[#1A1A1A] border border-[#2D281F] p-6 rounded-sm space-y-4 shadow-xl">
              <div className="flex items-center gap-3 border-b border-[#2D281F] pb-4">
                <div className="w-10 h-10 rounded-full bg-[#C5A059]/10 border border-[#C5A059]/40 flex items-center justify-center text-[#C5A059] shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#F9F6F0]">Location</h3>
                  <p className="text-xs font-sans text-[#C5A059] font-medium">{BRAND_INFO.foundedYear} • Anytown {LOCATION_INFO.postalCode}</p>
                </div>
              </div>

              <div className="font-sans text-sm space-y-2">
                <p className="font-semibold text-[#F9F6F0] text-base">{LOCATION_INFO.address}</p>
                <p className="text-xs text-[#A09885] leading-relaxed">
                  {LOCATION_INFO.nearby}
                </p>
              </div>

              {/* Transit Details */}
              <div className="bg-[#121212] border border-[#222222] p-3.5 rounded-sm flex items-start gap-3 text-xs font-sans text-[#D4C5A9]">
                <Train className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-[#F9F6F0] block mb-0.5">Nearby Transit:</span>
                  <span>Central Station ({LOCATION_INFO.transitLines}).</span>
                </div>
              </div>
            </div>

            {/* Direct Contact Buttons */}
            <div className="bg-[#1A1A1A] border border-[#2D281F] p-6 rounded-sm space-y-4 shadow-xl">
              <h3 className="font-serif text-lg font-bold text-[#F9F6F0] mb-2">
                Reach Us Directly
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Message Direct Button */}
                <a
                  href={`https://wa.me/${LOCATION_INFO.whatsappFormatted}?text=${encodeURIComponent(`Hello! I'd like to ask a question about appointments at ${BRAND_INFO.name}.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#1E2B20] hover:bg-[#27382A] text-emerald-300 border border-emerald-800/60 font-sans font-semibold text-xs py-3 px-4 rounded-sm flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md"
                >
                  <MessageSquare className="w-4 h-4 text-emerald-400" />
                  Message Us ({LOCATION_INFO.whatsapp})
                </a>

                {/* Call Direct Button */}
                <a
                  href={`tel:${LOCATION_INFO.phoneFormatted}`}
                  className="bg-[#1F1D18] hover:bg-[#2B271F] text-[#F9F6F0] border border-[#C5A059]/50 font-sans font-semibold text-xs py-3 px-4 rounded-sm flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md"
                >
                  <Phone className="w-4 h-4 text-[#C5A059]" />
                  Call Us ({LOCATION_INFO.phone})
                </a>
              </div>

              <div className="pt-2 flex items-center gap-2 text-xs text-[#A09885] font-sans">
                <Mail className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>Email: <a href={`mailto:${LOCATION_INFO.email}`} className="text-[#F9F6F0] hover:underline">{LOCATION_INFO.email}</a></span>
              </div>
            </div>

          </div>

          {/* Right: Opening Hours Table */}
          <div className="lg:col-span-6 bg-[#1A1A1A] border border-[#2D281F] p-6 sm:p-8 rounded-sm shadow-xl space-y-6">
            <div className="flex items-center justify-between border-b border-[#2D281F] pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#C5A059]/10 border border-[#C5A059]/40 flex items-center justify-center text-[#C5A059] shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#F9F6F0]">Opening Hours</h3>
                  <p className="text-xs font-sans text-[#A09885]">Walk-ins & Scheduled Bookings</p>
                </div>
              </div>

              <span className="bg-emerald-950/80 text-emerald-400 border border-emerald-800 text-[11px] font-sans font-semibold px-2.5 py-1 rounded-sm">
                Open 7 Days a Week
              </span>
            </div>

            {/* Opening Hours Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left font-sans text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-[#2A2A2A] text-[#888] uppercase tracking-wider text-[10px]">
                    <th className="py-2">Day</th>
                    <th className="py-2 text-right">Hours</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#262626]">
                  {OPENING_HOURS.map((h, i) => (
                    <tr
                      key={i}
                      className={h.isToday ? 'bg-[#C5A059]/10 font-semibold text-[#F9F6F0]' : 'text-[#D4C5A9]'}
                    >
                      <td className="py-3 font-medium flex items-center gap-2">
                        {h.day}
                        {h.isToday && (
                          <span className="text-[10px] bg-[#C5A059] text-[#141414] font-bold px-1.5 py-0.5 rounded uppercase">
                            Today
                          </span>
                        )}
                      </td>
                      <td className="py-3 text-right tabular-nums">
                        <span className={h.isToday ? 'text-[#C5A059]' : ''}>{h.hours}</span>
                        {h.note && (
                          <span className="block text-[10px] text-[#A09885] font-normal">{h.note}</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Quick Directions Link */}
            <div className="bg-[#141414] border border-[#282828] p-4 rounded-sm flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-sans text-[#A09885]">
              <div className="flex items-center gap-2">
                <Navigation className="w-4 h-4 text-[#C5A059] shrink-0" />
                <span>Coming from Central Station? Walk east along First Avenue for 3 minutes, then turn onto Main Street.</span>
              </div>
              <a
                href={LOCATION_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#262626] hover:bg-[#333] text-[#F9F6F0] px-3.5 py-2 rounded-sm whitespace-nowrap border border-[#3A3A3A] transition-colors"
              >
                Open Google Maps
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
