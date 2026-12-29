import LocationContact from '../components/LocationContact';
import ProductsShowcase from '../components/ProductsShowcase';
import { LOCATION_INFO } from '../data/barberData';

export default function ContactPage() {
  return (
    <div className="space-y-12 pb-16">
      {/* Header Banner */}
      <section className="bg-[#181818] border-b border-[#2B2822] py-12 px-4 sm:px-6 lg:px-8 text-center rounded-sm">
        <div className="max-w-3xl mx-auto space-y-3">
          <span className="text-xs uppercase tracking-[0.2em] font-sans text-[#C5A059] font-bold block">
            Downtown Neighborhood Location
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#F9F6F0]">
            Location, Hours & Contact
          </h1>
          <p className="font-sans text-xs sm:text-sm text-[#A09885] leading-relaxed max-w-xl mx-auto">
            Find us at {LOCATION_INFO.address}. Drop in, book online, or reach us directly by message or phone.
          </p>
        </div>
      </section>

      {/* Main Location & Contact Grid */}
      <LocationContact />

      {/* In-Store Collection Showcase */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ProductsShowcase />
      </div>
    </div>
  );
}
