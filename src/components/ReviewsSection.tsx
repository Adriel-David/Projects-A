import { Star, Quote, CheckCircle } from 'lucide-react';
import { BRAND_INFO, REVIEWS } from '../data/barberData';

export default function ReviewsSection() {
  return (
    <section id="reviews" className="py-16 md:py-24 bg-[#0F0F0F] relative z-10 border-t border-[#222222]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1 text-[#C5A059] mb-3">
            <Star className="w-5 h-5 fill-current" />
            <Star className="w-5 h-5 fill-current" />
            <Star className="w-5 h-5 fill-current" />
            <Star className="w-5 h-5 fill-current" />
            <Star className="w-5 h-5 fill-current" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#F9F6F0]">
            5.0 Stars Across {BRAND_INFO.reviewCountText} Sample Reviews
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#A09885] mt-2">
            Trusted by local residents, commuters, and returning visitors.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {REVIEWS.map((rev) => (
            <div
              key={rev.id}
              className="bg-[#181818] border border-[#2B2822] p-6 rounded-sm space-y-4 relative shadow-lg hover:border-[#C5A059]/40 transition-colors"
            >
              <Quote className="w-8 h-8 text-[#C5A059]/20 absolute top-5 right-5" />

              <div className="flex items-center gap-1 text-[#C5A059]">
                {Array.from({ length: rev.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>

              <p className="font-sans text-xs sm:text-sm text-[#D4C5A9] leading-relaxed italic font-light">
                "{rev.text}"
              </p>

              <div className="pt-3 border-t border-[#2A2A2A] flex items-center justify-between text-xs font-sans">
                <div>
                  <p className="font-serif font-bold text-[#F9F6F0]">{rev.author}</p>
                  <p className="text-[11px] text-[#A09885]">{rev.relativeTime}</p>
                </div>
                {rev.verifiedLocal && (
                  <span className="inline-flex items-center gap-1 text-[11px] text-[#C5A059] bg-[#C5A059]/10 px-2 py-0.5 rounded border border-[#C5A059]/30">
                    <CheckCircle className="w-3 h-3" />
                    Verified Review
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
