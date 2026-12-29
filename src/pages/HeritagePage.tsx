import { useState } from 'react';
import { History, Award, Compass, HeartHandshake, Disc3, Calendar } from 'lucide-react';
import detailImg from '../assets/images/stock_detail_studio_1798576334582.jpg';
import { BRAND_INFO, LOCATION_INFO } from '../data/barberData';

interface HeritagePageProps {
  onNavigate: (page: string, serviceId?: string) => void;
}

export default function HeritagePage({ onNavigate }: HeritagePageProps) {
  const [activeTab, setActiveTab] = useState<'founding' | 'spirit' | 'today'>('founding');

  const timelineEvents = [
    {
      year: 'Year 1',
      title: 'Opening on Main Street',
      description: 'John Doe opens the first location with a focus on attentive service and a welcoming local atmosphere.',
    },
    {
      year: 'Year 5',
      title: 'Expanding the Space',
      description: 'The studio grows to accommodate more guests with warm wood finishes and a dedicated waiting area.',
    },
    {
      year: 'Year 10',
      title: 'Alex Smith Joins the Team',
      description: 'Bringing years of experience, Alex helps expand the range of sessions and standards across the studio.',
    },
    {
      year: 'Year 15',
      title: 'Refreshing the Lounge',
      description: 'Thoughtful interior updates create a brighter, quieter space for guests to relax before appointments.',
    },
    {
      year: 'Today',
      title: `${BRAND_INFO.reviewCount} Placeholder Reviews`,
      description: 'Continuing to welcome returning neighbors and new visitors with the same dependable approach.',
    },
  ];

  return (
    <div className="space-y-16 pb-16">

      {/* Header Banner */}
      <section className="bg-[#181818] border-b border-[#2B2822] py-12 px-4 sm:px-6 lg:px-8 text-center rounded-sm">
        <div className="max-w-3xl mx-auto space-y-3">
          <span className="text-xs uppercase tracking-[0.2em] font-sans text-[#C5A059] font-bold block">
            Our Story
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#F9F6F0]">
            Built on Simple Standards
          </h1>
          <p className="font-sans text-xs sm:text-sm text-[#A09885] leading-relaxed max-w-xl mx-auto">
            Founded by John Doe, {BRAND_INFO.name} provides a calm, dependable neighborhood space centered on unhurried service and genuine hospitality.
          </p>
        </div>
      </section>

      {/* Main Narrative Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

        {/* Tab Selector Buttons */}
        <div className="flex justify-center">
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
              Today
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
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#F9F6F0]">
                    Started With a Clear Vision
                  </h2>
                  <p className="font-sans text-sm text-[#D4C5A9] leading-relaxed font-light">
                    When John Doe opened the doors at {LOCATION_INFO.address}, the neighborhood was growing quickly. The goal was to build a calm, straightforward place where quality always comes ahead of rushing.
                  </p>
                  <p className="font-sans text-sm text-[#D4C5A9] leading-relaxed font-light">
                    That same guiding principle shapes every appointment and visitor interaction today.
                  </p>
                </div>
              )}

              {activeTab === 'spirit' && (
                <div className="space-y-4 animate-in fade-in duration-300">
                  <div className="inline-flex items-center gap-2 text-xs font-sans text-[#C5A059] font-bold uppercase tracking-wider">
                    <Compass className="w-4 h-4" />
                    In the Heart of Anytown
                  </div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#F9F6F0]">
                    A Space for Locals & Visitors
                  </h2>
                  <p className="font-sans text-sm text-[#D4C5A9] leading-relaxed font-light">
                    Situated just 5 minutes from Central Station and a short walk from Downtown Square, our location welcomes regulars and visitors stopping by for the first time.
                  </p>
                  <p className="font-sans text-sm text-[#D4C5A9] leading-relaxed font-light">
                    Simple interiors, warm lighting, and relaxed background music set an easy pace from the moment you walk in.
                  </p>
                </div>
              )}

              {activeTab === 'today' && (
                <div className="space-y-4 animate-in fade-in duration-300">
                  <div className="inline-flex items-center gap-2 text-xs font-sans text-[#C5A059] font-bold uppercase tracking-wider">
                    <Award className="w-4 h-4" />
                    Consistent Quality
                  </div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#F9F6F0]">
                    Dedicated Team & Thoughtful Service
                  </h2>
                  <p className="font-sans text-sm text-[#D4C5A9] leading-relaxed font-light">
                    Today, John Doe works alongside Senior Specialist Alex Smith and Style Specialist Jordan Taylor, balancing classic craftsmanship with modern expectations.
                  </p>
                  <p className="font-sans text-sm text-[#D4C5A9] leading-relaxed font-light">
                    Every guest is welcomed with complimentary refreshments and an unhurried consultation before we begin.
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

        {/* Timeline */}
        <div className="bg-[#181818] border border-[#2B2822] p-8 sm:p-12 rounded-sm space-y-8">
          <div className="text-center max-w-xl mx-auto">
            <span className="text-xs uppercase tracking-[0.2em] font-sans text-[#C5A059] font-bold block mb-1">
              Timeline
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#F9F6F0]">
              Sample Milestones
            </h2>
          </div>

          <div className="space-y-6 relative before:absolute before:left-4 sm:before:left-1/2 before:top-2 before:bottom-2 before:w-0.5 before:bg-[#C5A059]/30">
            {timelineEvents.map((evt, idx) => (
              <div key={idx} className={`relative flex flex-col sm:flex-row items-start sm:items-center ${idx % 2 === 0 ? 'sm:flex-row-reverse' : ''}`}>
                <div className="sm:w-1/2 p-4 pl-10 sm:pl-4 sm:pr-8 text-left sm:text-right">
                  <span className="font-serif text-xl font-bold text-[#C5A059] block">{evt.year}</span>
                  <h3 className="font-serif text-base font-bold text-[#F9F6F0] mt-1">{evt.title}</h3>
                  <p className="text-xs text-[#A09885] mt-1 leading-relaxed">{evt.description}</p>
                </div>

                {/* Marker dot */}
                <div className="absolute left-2.5 sm:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-[#C5A059] border-2 border-[#141414] shadow-md z-10"></div>

                <div className="hidden sm:block sm:w-1/2"></div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="bg-[#1F1D18] border border-[#C5A059]/40 p-8 rounded-sm text-center space-y-4">
          <h3 className="font-serif text-2xl font-bold text-[#F9F6F0]">Visit Us in Person</h3>
          <p className="text-xs sm:text-sm text-[#D4C5A9] max-w-lg mx-auto">
            Book your appointment online or stop by at {LOCATION_INFO.address}.
          </p>
          <button
            onClick={() => onNavigate('booking')}
            className="bg-[#C5A059] hover:bg-[#D8B46B] text-[#141414] font-sans font-bold text-xs px-6 py-3 rounded-sm transition-all shadow-lg inline-flex items-center gap-2 cursor-pointer"
          >
            <Calendar className="w-4 h-4" />
            Book Appointment Online
          </button>
        </div>

      </section>

    </div>
  );
}
