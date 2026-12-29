import BookingModule from '../components/BookingModule';

interface BookingPageProps {
  selectedServiceId?: string;
  onBookingConfirmed?: (ref: string) => void;
}

export default function BookingPage({ selectedServiceId, onBookingConfirmed }: BookingPageProps) {
  return (
    <div className="pb-12 space-y-8">
      {/* Top Page Header */}
      <section className="bg-[#181818] border-b border-[#2B2822] py-10 px-4 sm:px-6 lg:px-8 text-center rounded-sm">
        <div className="max-w-3xl mx-auto space-y-2">
          <span className="text-xs uppercase tracking-[0.2em] font-sans text-[#C5A059] font-bold block">
            Online Reservation
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#F9F6F0]">
            Book Your Appointment
          </h1>
          <p className="font-sans text-xs sm:text-sm text-[#A09885] leading-relaxed max-w-xl mx-auto">
            Reserve your preferred slot in a few simple steps. A small $5 deposit holds your booking and is applied toward your total on arrival.
          </p>
        </div>
      </section>

      {/* Main Interactive Booking Module */}
      <BookingModule
        selectedServiceId={selectedServiceId}
        onBookingConfirmed={onBookingConfirmed}
      />
    </div>
  );
}
