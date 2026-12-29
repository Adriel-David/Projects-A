import { useState } from 'react';
import { History, Award, Compass, HeartHandshake, Disc3 } from 'lucide-react';
import detailImg from '../assets/images/stock_detail_studio_1798576334582.jpg';
import { BRAND_INFO, LOCATION_INFO } from '../data/barberData';

export default function HeritageSection() {
  const [activeTab, setActiveTab] = useState<'founding' | 'spirit' | 'today'>('founding');

  return (
    <section id="heritage" className="py-16 md:py-24 bg-[#0D0D0D] relative z-10 border-t border-[#222222]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs uppercase tracking-[0.2em] font-sans text-[#C5A059] font-bold block mb-2">
            Our Story
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#F9F6F0]">
            Serving Our Community on Main Street
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#A09885] mt-3 leading-relaxed">
            Founded by John Doe, {BRAND_INFO.name} was built on a straightforward promise: unhurried attention, dependable standards, and a welcoming local space.
          </p>
        </div>

        {/* Tab Selector Buttons */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex bg-[#161616] p-1.5 rounded-sm border border-[#2D281F]">
            <button
              onClick={() => setActiveTab('founding')}
              className={`px-4 py-2 rounded-sm text-xs font-sans font-semibold transition-all cursor-pointer ${
                activeTab === 'founding'
                  ? 'bg-[#C5A059] text-[#141414] shadow-md'
                  : 'text-[#A09885] hover:text-[#F9F6F0]'
              }`}
            >
              The Beginning
            </button>
            <button
              onClick={() => setActiveTab('spirit')}
              className={`px-4 py-2 rounded-sm text-xs font-sans font-semibold transition-all cursor-pointer ${
                activeTab === 'spirit'
                  ? 'bg-[#C5A059] text-[#141414] shadow-md'
                  : 'text-[#A09885] hover:text-[#F9F6F0]'
              }`}
            >
              Neighborhood Spirit
            </button>
            <button
              onClick={() => setActiveTab('today')}
              className={`px-4 py-2 rounded-sm text-xs font-sans font-semibold transition-all cursor-pointer ${
                activeTab === 'today'
                  ? 'bg-[#C5A059] text-[#141414] shadow-md'
                  : 'text-[#A09885] hover:text-[#F9F6F0]'
              }`}
            >
              Where We Are Today
            </button>
          </div>
        </div>

        {/* Tab Content Box */}
        <div className="bg-[#161616] border border-[#2D281F] rounded-sm p-6 sm:p-10 shadow-2xl">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

            {/* Text Side */}
            <div className="lg:col-span-7 space-y-5">

              {activeTab === 'founding' && (
                <div className="space-y-4 animate-in fade-in duration-300">
                  <div className="inline-flex items-center gap-2 text-xs font-sans text-[#C5A059] font-bold uppercase tracking-wider">
                    <History className="w-4 h-4" />
                    Est. {BRAND_INFO.foundedYear}
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#F9F6F0]">
                    Started With a Simple Idea
                  </h3>
                  <p className="font-sans text-sm text-[#D4C5A9] leading-relaxed font-light">
                    When John Doe first opened the doors at {LOCATION_INFO.address}, the vision was simple: create a calm, dependable space where visitors could take their time and feel looked after.
                  </p>
                  <p className="font-sans text-sm text-[#D4C5A9] leading-relaxed font-light">
                    Over the years, the space has grown alongside the surrounding neighborhood while keeping that same unhurried commitment to quality.
                  </p>
                </div>
              )}

              {activeTab === 'spirit' && (
                <div className="space-y-4 animate-in fade-in duration-300">
                  <div className="inline-flex items-center gap-2 text-xs font-sans text-[#C5A059] font-bold uppercase tracking-wider">
                    <Compass className="w-4 h-4" />
                    At the Heart of Anytown
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#F9F6F0]">
                    A Space for Locals & Visitors
                  </h3>
                  <p className="font-sans text-sm text-[#D4C5A9] leading-relaxed font-light">
                    Located just 5 minutes from Central Station and a short walk from Downtown Square, our doors are open to regular neighbors and first-time visitors alike.
                  </p>
                  <p className="font-sans text-sm text-[#D4C5A9] leading-relaxed font-light">
                    Soft natural light, curated background music, and thoughtful details help every appointment feel like a brief pause from a busy day.
                  </p>
                </div>
              )}

              {activeTab === 'today' && (
                <div className="space-y-4 animate-in fade-in duration-300">
                  <div className="inline-flex items-center gap-2 text-xs font-sans text-[#C5A059] font-bold uppercase tracking-wider">
                    <Award className="w-4 h-4" />
                    Consistent Standards
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#F9F6F0]">
                    Dedicated Team & Thoughtful Care
                  </h3>
                  <p className="font-sans text-sm text-[#D4C5A9] leading-relaxed font-light">
                    Today, John Doe works alongside Senior Specialist Alex Smith and Style Specialist Jordan Taylor, blending classic attention to detail with modern techniques.
                  </p>
                  <p className="font-sans text-sm text-[#D4C5A9] leading-relaxed font-light">
                    Every guest is welcomed with complimentary refreshments and a brief consultation before each session begins.
                  </p>
                </div>
              )}

              {/* Feature Highlights Grid */}
              <div className="pt-4 grid grid-cols-2 gap-4 border-t border-[#2D281F] text-xs font-sans text-[#D4C5A9]">
                <div className="flex items-center gap-2">
                  <HeartHandshake className="w-4 h-4 text-[#C5A059]" />
                  <span>Personal Consultation</span>
                </div>
                <div className="flex items-center gap-2">
                  <Disc3 className="w-4 h-4 text-[#C5A059]" />
                  <span>Calm Studio Atmosphere</span>
                </div>
              </div>

            </div>

            {/* Image Detail Side */}
            <div className="lg:col-span-5">
              <div className="relative rounded-sm overflow-hidden border border-[#3D3323] shadow-xl group bg-[#121212]">
                <img
                  src={detailImg}
                  alt="Minimalist studio table with folded linen cloths and ceramic mug"
                  className="w-full h-[320px] object-cover group-hover:scale-105 transition-transform duration-500 filter contrast-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent opacity-80"></div>
                <div className="absolute bottom-4 left-4 right-4 text-center bg-[#141414]/90 p-3 rounded border border-[#C5A059]/30">
                  <span className="font-serif text-xs font-bold text-[#F9F6F0] block">Calm Spaces & Thoughtful Details</span>
                  <span className="text-[10px] text-[#C5A059] font-sans">{BRAND_INFO.name} • {BRAND_INFO.foundedYear}</span>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
