import { ShoppingBag, Sparkles, Check } from 'lucide-react';
import { PRODUCTS } from '../data/barberData';
import { useState } from 'react';

export default function ProductsShowcase() {
  const [reservedProducts, setReservedProducts] = useState<string[]>([]);

  const toggleProduct = (id: string) => {
    if (reservedProducts.includes(id)) {
      setReservedProducts(reservedProducts.filter(p => p !== id));
    } else {
      setReservedProducts([...reservedProducts, id]);
    }
  };

  return (
    <section id="products" className="py-16 md:py-24 bg-[#141414] relative z-10 border-t border-[#222222]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-[0.2em] font-sans text-[#C5A059] font-bold block mb-2">
            In-Store Collection
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#F9F6F0]">
            Essential Studio Range
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#A09885] mt-2">
            A small selection of placeholder items available to reserve online and pick up during your next visit.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PRODUCTS.map((prod) => {
            const isAdded = reservedProducts.includes(prod.id);
            return (
              <div
                key={prod.id}
                className="bg-[#1A1A1A] border border-[#2D281F] hover:border-[#C5A059]/60 rounded-sm overflow-hidden flex flex-col justify-between transition-all duration-300 shadow-xl group"
              >
                <div>
                  <div className="relative h-48 overflow-hidden bg-[#0F0F0F]">
                    <img
                      src={prod.image}
                      alt={prod.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-95"
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute top-3 right-3 bg-[#141414]/90 text-[#C5A059] border border-[#C5A059]/40 text-[11px] font-sans font-semibold px-2.5 py-1 rounded-sm">
                      {prod.size}
                    </span>
                  </div>

                  <div className="p-5 space-y-2">
                    <div className="flex justify-between items-start gap-2">
                      <h3 className="font-serif text-lg font-bold text-[#F9F6F0] group-hover:text-[#C5A059] transition-colors">
                        {prod.name}
                      </h3>
                      <span className="font-serif text-xl font-bold text-[#C5A059] shrink-0 tabular-nums">
                        ${prod.price}
                      </span>
                    </div>

                    <p className="font-sans text-xs text-[#A09885] leading-relaxed">
                      {prod.description}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-0">
                  <button
                    onClick={() => toggleProduct(prod.id)}
                    className={`w-full py-2.5 px-4 rounded-sm font-sans text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                      isAdded
                        ? 'bg-emerald-800 text-white border border-emerald-600'
                        : 'bg-[#262626] hover:bg-[#333] text-[#F9F6F0] border border-[#3A3A3A] hover:border-[#C5A059]'
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-400" />
                        Reserved for Pick-Up
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-4 h-4 text-[#C5A059]" />
                        Reserve for In-Store Pick-Up (${prod.price})
                      </>
                    )}
                  </button>
                </div>

              </div>
            );
          })}
        </div>

        {reservedProducts.length > 0 && (
          <div className="mt-6 max-w-md mx-auto bg-[#1F1D18] border border-[#C5A059]/40 p-4 rounded-sm text-center font-sans text-xs text-[#F9F6F0] animate-in fade-in">
            <span className="text-[#C5A059] font-bold">
              <Sparkles className="w-4 h-4 inline mr-1" />
              {reservedProducts.length} item(s) reserved.
            </span>{' '}
            Your items will be ready for pick-up during your visit.
          </div>
        )}

      </div>
    </section>
  );
}
