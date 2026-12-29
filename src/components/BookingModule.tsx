import { useState, useId, FormEvent } from 'react';
import {
  Check,
  Clock,
  Calendar,
  User,
  Phone,
  Mail,
  Coffee,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  Download,
  MessageSquare,
  Sparkles,
  Bookmark
} from 'lucide-react';
import { BRAND_INFO, SERVICES, TIME_SLOTS, DATE_OPTIONS, LOCATION_INFO } from '../data/barberData';
import { Service, TimeSlot, DateOption } from '../types';

interface BookingModuleProps {
  selectedServiceId?: string;
  onBookingConfirmed?: (ref: string) => void;
}

export default function BookingModule({ selectedServiceId }: BookingModuleProps) {
  // Step state: 1 = Service, 2 = Date & Time Range, 3 = Details & Confirm, 4 = Confirmation State
  const [currentStep, setCurrentStep] = useState<number>(1);

  // Selection states
  const [selectedService, setSelectedService] = useState<Service>(() => {
    const found = SERVICES.find(s => s.id === selectedServiceId);
    return found || SERVICES[0];
  });

  const [selectedDate, setSelectedDate] = useState<DateOption>(DATE_OPTIONS[0]);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<TimeSlot | null>(TIME_SLOTS[0]);

  // Customer Details Form State
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [drinkPreference, setDrinkPreference] = useState('Herbal Tea');
  const [specialNotes, setSpecialNotes] = useState('');
  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});

  // Confirmation result
  const [bookingRef, setBookingRef] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Accessible IDs for form fields
  const nameInputId = useId();
  const phoneInputId = useId();
  const emailInputId = useId();
  const drinkSelectId = useId();
  const notesTextareaId = useId();

  // Handle service pre-selection if prop changes
  if (selectedServiceId && selectedService.id !== selectedServiceId) {
    const matched = SERVICES.find(s => s.id === selectedServiceId);
    if (matched) {
      setSelectedService(matched);
    }
  }

  // Filter time slots by category
  const morningSlots = TIME_SLOTS.filter(s => s.category === 'morning');
  const afternoonSlots = TIME_SLOTS.filter(s => s.category === 'afternoon');
  const eveningSlots = TIME_SLOTS.filter(s => s.category === 'evening');

  const validateStep3 = () => {
    const errors: { [key: string]: string } = {};
    if (!customerName.trim()) {
      errors.name = 'Please enter your full name';
    }
    if (!customerPhone.trim() || customerPhone.trim().length < 7) {
      errors.phone = 'Please enter a valid contact number';
    }
    if (!customerEmail.trim() || !customerEmail.includes('@')) {
      errors.email = 'Please enter a valid email address';
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleConfirmReservation = (e: FormEvent) => {
    e.preventDefault();
    if (!validateStep3()) return;

    setIsSubmitting(true);

    setTimeout(() => {
      const generatedRef = `REF-0000-${Math.floor(1000 + Math.random() * 9000)}`;
      setBookingRef(generatedRef);
      setIsSubmitting(false);
      setCurrentStep(4);
    }, 1200);
  };

  // Generate .ics calendar download
  const handleDownloadCalendar = () => {
    const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//${BRAND_INFO.name}//Booking//EN
BEGIN:VEVENT
SUMMARY:Appointment: ${selectedService.name} - ${BRAND_INFO.name}
DESCRIPTION:Reservation #${bookingRef} at ${BRAND_INFO.name} (${LOCATION_INFO.address}).
LOCATION:${LOCATION_INFO.address}
BEGIN:VALARM
TRIGGER:-PT1H
ACTION:DISPLAY
DESCRIPTION:Reminder: Appointment in 1 hour
END:VALARM
END:VEVENT
END:VCALENDAR`;

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute('download', `Appointment_${bookingRef}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="booking" className="py-16 md:py-24 bg-[#0F0F0F] relative z-10 border-y border-[#222222]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-[0.2em] font-sans text-[#C5A059] font-bold block mb-2">
            Online Reservation
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#F9F6F0]">
            Reserve Your Appointment
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#A09885] mt-3">
            Select your preferred option and convenient time slot. A small $5 deposit secures your booking and is deducted on arrival.
          </p>
        </div>

        {/* Step Indicator Bar */}
        {currentStep < 4 && (
          <div className="mb-10 max-w-3xl mx-auto">
            <div className="flex items-center justify-between text-xs font-sans font-medium text-[#A09885] mb-3">
              <span className={`flex items-center gap-1.5 ${currentStep >= 1 ? 'text-[#C5A059] font-semibold' : ''}`}>
                <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${currentStep >= 1 ? 'bg-[#C5A059] text-[#141414]' : 'bg-[#262626] text-[#A09885]'}`}>
                  1
                </span>
                1. Choose Option
              </span>

              <div className="flex-1 h-[1px] bg-[#2A2A2A] mx-4"></div>

              <span className={`flex items-center gap-1.5 ${currentStep >= 2 ? 'text-[#C5A059] font-semibold' : ''}`}>
                <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${currentStep >= 2 ? 'bg-[#C5A059] text-[#141414]' : 'bg-[#262626] text-[#A09885]'}`}>
                  2
                </span>
                2. Date & Time Range
              </span>

              <div className="flex-1 h-[1px] bg-[#2A2A2A] mx-4"></div>

              <span className={`flex items-center gap-1.5 ${currentStep >= 3 ? 'text-[#C5A059] font-semibold' : ''}`}>
                <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${currentStep >= 3 ? 'bg-[#C5A059] text-[#141414]' : 'bg-[#262626] text-[#A09885]'}`}>
                  3
                </span>
                3. Summary & Confirm
              </span>
            </div>
          </div>
        )}

        {/* Container Box */}
        <div className="bg-[#161616] border border-[#2D281F] rounded-sm p-6 sm:p-8 md:p-10 shadow-2xl relative">

          {/* ================= STEP 1: CHOOSE OPTION ================= */}
          {currentStep === 1 && (
            <div className="space-y-8 animate-in fade-in duration-300">

              {/* Header */}
              <div>
                <h3 className="font-serif text-2xl font-bold text-[#F9F6F0] flex items-center gap-2">
                  <Bookmark className="w-5 h-5 text-[#C5A059]" />
                  Step 1: Choose Your Option
                </h3>
                <p className="font-sans text-xs sm:text-sm text-[#A09885] mt-1">
                  Select a session below. All bookings include a complimentary beverage on arrival.
                </p>
              </div>

              {/* Option Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {SERVICES.map((s) => {
                  const isSelected = selectedService.id === s.id;
                  return (
                    <div
                      key={s.id}
                      onClick={() => setSelectedService(s)}
                      className={`p-5 rounded-sm border cursor-pointer transition-all duration-200 relative flex flex-col justify-between ${
                        isSelected
                          ? 'bg-[#1F1D18] border-[#C5A059] ring-1 ring-[#C5A059]/50 shadow-lg'
                          : 'bg-[#1A1A1A] border-[#2A2A2A] hover:border-[#444] hover:bg-[#202020]'
                      }`}
                    >
                      {s.popular && (
                        <span className="absolute -top-2.5 right-4 bg-[#C5A059] text-[#141414] text-[10px] uppercase font-sans font-bold px-2 py-0.5 rounded-sm tracking-wider">
                          Popular
                        </span>
                      )}

                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-serif text-lg font-bold text-[#F9F6F0]">
                            {s.name}
                          </h4>
                          <span className="font-sans text-xl font-bold text-[#C5A059] shrink-0 tabular-nums">
                            ${s.price}
                          </span>
                        </div>

                        <p className="font-sans text-xs text-[#B5A890] mt-2 leading-relaxed">
                          {s.description}
                        </p>

                        {s.includes && (
                          <div className="mt-3 flex flex-wrap gap-1.5">
                            {s.includes.map((item, idx) => (
                              <span key={idx} className="inline-flex items-center gap-1 text-[11px] font-sans bg-[#141414] text-[#A09885] px-2 py-0.5 rounded border border-[#2A2A2A]">
                                <Check className="w-3 h-3 text-[#C5A059]" />
                                {item}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="mt-4 pt-3 border-t border-[#2A2A2A] flex items-center justify-between text-xs font-sans">
                        <span className="text-[#888] flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-[#C5A059]" />
                          {s.durationMinutes} minutes
                        </span>
                        <span className={`font-semibold flex items-center gap-1 ${isSelected ? 'text-[#C5A059]' : 'text-[#666]'}`}>
                          {isSelected ? 'Selected' : 'Select'}
                          <ChevronRight className="w-4 h-4" />
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Bottom Step 1 Action */}
              <div className="pt-4 flex justify-end">
                <button
                  onClick={() => setCurrentStep(2)}
                  className="bg-[#C5A059] hover:bg-[#D8B46B] text-[#141414] font-sans font-semibold text-sm px-6 py-3 rounded-sm transition-all duration-200 flex items-center gap-2 shadow-lg cursor-pointer"
                >
                  Continue to Date & Time
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          )}

          {/* ================= STEP 2: SELECT DATE & TIME RANGE ================= */}
          {currentStep === 2 && (
            <div className="space-y-8 animate-in fade-in duration-300">

              {/* Header */}
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-serif text-2xl font-bold text-[#F9F6F0] flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-[#C5A059]" />
                    Step 2: Select Date & Time Slot Range
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-[#A09885] mt-1">
                    Choose a day and time. Slots are grouped by morning, afternoon, and evening.
                  </p>
                </div>
                <button
                  onClick={() => setCurrentStep(1)}
                  className="text-xs text-[#A09885] hover:text-[#C5A059] underline flex items-center gap-1 cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" /> Back to Options
                </button>
              </div>

              {/* Date Selector */}
              <div>
                <label className="block text-xs uppercase tracking-wider font-sans text-[#C5A059] font-bold mb-3">
                  Select Date
                </label>
                <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin">
                  {DATE_OPTIONS.map((d) => {
                    const isSelected = selectedDate.id === d.id;
                    return (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => setSelectedDate(d)}
                        className={`px-4 py-3 rounded-sm border font-sans text-xs font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer text-left flex flex-col min-w-[110px] ${
                          isSelected
                            ? 'bg-[#C5A059] text-[#141414] border-[#C5A059] shadow-md'
                            : 'bg-[#1A1A1A] text-[#D4C5A9] border-[#2A2A2A] hover:border-[#444]'
                        }`}
                      >
                        <span className="text-[10px] opacity-80 uppercase tracking-wider">{d.isToday ? 'Today' : 'Date'}</span>
                        <span className="text-sm font-serif font-bold mt-0.5">{d.label}</span>
                      </button>
                    );
                  })}
                </div>
                <p className="text-xs text-[#888] mt-2 italic font-sans">
                  Selected: <span className="text-[#C5A059] font-medium">{selectedDate.dateFormatted}</span>
                </p>
              </div>

              {/* Time Range Categories */}
              <div className="space-y-6 pt-2">

                {/* 1. Morning */}
                <div className="bg-[#1A1A1A] border border-[#282828] p-4 rounded-sm">
                  <div className="flex items-center justify-between mb-3 border-b border-[#262626] pb-2">
                    <span className="font-serif text-sm font-bold text-[#F9F6F0] flex items-center gap-2">
                      <Clock className="w-4 h-4 text-[#C5A059]" />
                      Morning <span className="text-xs font-sans font-normal text-[#A09885]">(08:00 AM – 12:00 PM)</span>
                    </span>
                    <span className="text-[11px] text-[#A09885] font-sans">Early Appointment Slots</span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                    {morningSlots.map((slot, idx) => {
                      const isSelected = selectedTimeSlot?.time === slot.time && selectedTimeSlot?.period === slot.period;
                      return (
                        <button
                          key={idx}
                          type="button"
                          disabled={!slot.available}
                          onClick={() => setSelectedTimeSlot(slot)}
                          className={`py-2.5 px-3 rounded-sm border text-xs font-sans font-semibold transition-all duration-200 flex items-center justify-center gap-1 tabular-nums ${
                            !slot.available
                              ? 'bg-[#121212] text-[#444] border-[#222] cursor-not-allowed line-through'
                              : isSelected
                                ? 'bg-[#C5A059] text-[#141414] border-[#C5A059] ring-2 ring-[#C5A059]/40 shadow-md'
                                : 'bg-[#222222] text-[#F9F6F0] border-[#333333] hover:border-[#C5A059]/60 cursor-pointer'
                          }`}
                        >
                          {slot.time} {slot.period}
                          {!slot.available && <span className="text-[9px] block text-[#666] ml-1">(Taken)</span>}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 2. Afternoon */}
                <div className="bg-[#1A1A1A] border border-[#282828] p-4 rounded-sm">
                  <div className="flex items-center justify-between mb-3 border-b border-[#262626] pb-2">
                    <span className="font-serif text-sm font-bold text-[#F9F6F0] flex items-center gap-2">
                      <Clock className="w-4 h-4 text-[#C5A059]" />
                      Afternoon <span className="text-xs font-sans font-normal text-[#A09885]">(12:00 PM – 04:00 PM)</span>
                    </span>
                    <span className="text-[11px] text-[#A09885] font-sans">Midday Appointment Slots</span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                    {afternoonSlots.map((slot, idx) => {
                      const isSelected = selectedTimeSlot?.time === slot.time && selectedTimeSlot?.period === slot.period;
                      return (
                        <button
                          key={idx}
                          type="button"
                          disabled={!slot.available}
                          onClick={() => setSelectedTimeSlot(slot)}
                          className={`py-2.5 px-3 rounded-sm border text-xs font-sans font-semibold transition-all duration-200 flex items-center justify-center gap-1 tabular-nums ${
                            !slot.available
                              ? 'bg-[#121212] text-[#444] border-[#222] cursor-not-allowed line-through'
                              : isSelected
                                ? 'bg-[#C5A059] text-[#141414] border-[#C5A059] ring-2 ring-[#C5A059]/40 shadow-md'
                                : 'bg-[#222222] text-[#F9F6F0] border-[#333333] hover:border-[#C5A059]/60 cursor-pointer'
                          }`}
                        >
                          {slot.time} {slot.period}
                          {!slot.available && <span className="text-[9px] block text-[#666] ml-1">(Taken)</span>}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 3. Evening */}
                <div className="bg-[#1A1A1A] border border-[#282828] p-4 rounded-sm">
                  <div className="flex items-center justify-between mb-3 border-b border-[#262626] pb-2">
                    <span className="font-serif text-sm font-bold text-[#F9F6F0] flex items-center gap-2">
                      <Clock className="w-4 h-4 text-[#C5A059]" />
                      Evening <span className="text-xs font-sans font-normal text-[#A09885]">(04:00 PM – 07:00 PM)</span>
                    </span>
                    <span className="text-[11px] text-[#A09885] font-sans">Late Afternoon Slots</span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                    {eveningSlots.map((slot, idx) => {
                      const isSelected = selectedTimeSlot?.time === slot.time && selectedTimeSlot?.period === slot.period;
                      return (
                        <button
                          key={idx}
                          type="button"
                          disabled={!slot.available}
                          onClick={() => setSelectedTimeSlot(slot)}
                          className={`py-2.5 px-3 rounded-sm border text-xs font-sans font-semibold transition-all duration-200 flex items-center justify-center gap-1 tabular-nums ${
                            !slot.available
                              ? 'bg-[#121212] text-[#444] border-[#222] cursor-not-allowed line-through'
                              : isSelected
                                ? 'bg-[#C5A059] text-[#141414] border-[#C5A059] ring-2 ring-[#C5A059]/40 shadow-md'
                                : 'bg-[#222222] text-[#F9F6F0] border-[#333333] hover:border-[#C5A059]/60 cursor-pointer'
                          }`}
                        >
                          {slot.time} {slot.period}
                          {!slot.available && <span className="text-[9px] block text-[#666] ml-1">(Taken)</span>}
                        </button>
                      );
                    })}
                  </div>
                </div>

              </div>

              {/* Navigation Actions */}
              <div className="pt-4 flex justify-between items-center">
                <button
                  type="button"
                  onClick={() => setCurrentStep(1)}
                  className="bg-[#222] hover:bg-[#333] text-[#D4C5A9] font-sans text-sm px-5 py-2.5 rounded-sm flex items-center gap-1.5 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" /> Back
                </button>

                <button
                  type="button"
                  disabled={!selectedTimeSlot}
                  onClick={() => setCurrentStep(3)}
                  className="bg-[#C5A059] hover:bg-[#D8B46B] disabled:bg-[#333] disabled:text-[#666] text-[#141414] font-sans font-semibold text-sm px-6 py-3 rounded-sm transition-all duration-200 flex items-center gap-2 shadow-lg cursor-pointer"
                >
                  Continue to Summary
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          )}

          {/* ================= STEP 3: QUICK SUMMARY & CONFIRMATION FORM ================= */}
          {currentStep === 3 && (
            <div className="space-y-8 animate-in fade-in duration-300">

              {/* Header */}
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-serif text-2xl font-bold text-[#F9F6F0] flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-[#C5A059]" />
                    Step 3: Summary & Confirmation
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-[#A09885] mt-1">
                    Review your selected appointment details and enter your contact information.
                  </p>
                </div>
                <button
                  onClick={() => setCurrentStep(2)}
                  className="text-xs text-[#A09885] hover:text-[#C5A059] underline flex items-center gap-1 cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" /> Back to Time Slots
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                {/* Left: Summary Card */}
                <div className="lg:col-span-5 bg-[#1F1D18] border border-[#3D3323] p-6 rounded-sm space-y-5">
                  <div className="border-b border-[#3D3323] pb-3 flex items-center justify-between">
                    <span className="text-xs uppercase font-sans font-bold text-[#C5A059] tracking-wider">
                      Booking Summary
                    </span>
                    <span className="text-[11px] font-sans text-[#A09885]">{BRAND_INFO.name}</span>
                  </div>

                  <div className="space-y-3 font-sans text-sm">
                    <div>
                      <p className="text-xs text-[#888]">Selected Option</p>
                      <p className="font-serif text-lg font-bold text-[#F9F6F0]">{selectedService.name}</p>
                      <p className="text-xs text-[#C5A059] mt-0.5 tabular-nums">{selectedService.durationMinutes} minutes • ${selectedService.price}</p>
                    </div>

                    <div className="pt-2 border-t border-[#2A241A]">
                      <p className="text-xs text-[#888]">Date & Time</p>
                      <p className="font-semibold text-[#F9F6F0]">{selectedDate.dateFormatted}</p>
                      <p className="text-xs text-[#C5A059] font-medium tabular-nums">{selectedTimeSlot?.time} {selectedTimeSlot?.period} slot</p>
                    </div>

                    <div className="pt-2 border-t border-[#2A241A]">
                      <p className="text-xs text-[#888]">Location</p>
                      <p className="text-xs text-[#F9F6F0] font-medium">{LOCATION_INFO.address}</p>
                      <p className="text-[11px] text-[#A09885]">5 mins walk from Central Station</p>
                    </div>
                  </div>

                  {/* Pricing Breakdown */}
                  <div className="pt-4 border-t border-[#3D3323] space-y-2 text-xs font-sans tabular-nums">
                    <div className="flex justify-between text-[#A09885]">
                      <span>Session Total:</span>
                      <span className="font-semibold text-[#F9F6F0]">${selectedService.price}.00</span>
                    </div>
                    <div className="flex justify-between text-[#A09885]">
                      <span>Deposit Required Now:</span>
                      <span className="font-semibold text-[#C5A059]">$5.00</span>
                    </div>
                    <div className="flex justify-between text-[#A09885] border-t border-[#2A241A] pt-2 font-medium">
                      <span>Remaining Balance at Location:</span>
                      <span className="text-[#F9F6F0]">${selectedService.price - 5}.00</span>
                    </div>
                  </div>
                </div>

                {/* Right: Customer Info Form */}
                <form onSubmit={handleConfirmReservation} className="lg:col-span-7 space-y-4">

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Full Name */}
                    <div>
                      <label htmlFor={nameInputId} className="block text-xs font-sans font-semibold text-[#D4C5A9] mb-1">
                        Full Name *
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-[#A09885] absolute left-3 top-3" />
                        <input
                          id={nameInputId}
                          type="text"
                          required
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          placeholder="e.g. Jane Doe"
                          className="w-full bg-[#1A1A1A] border border-[#333] focus:border-[#C5A059] text-[#F9F6F0] text-sm rounded-sm pl-9 pr-3 py-2.5 focus:outline-none"
                        />
                      </div>
                      {formErrors.name && <p className="text-[11px] text-red-400 mt-1">{formErrors.name}</p>}
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label htmlFor={phoneInputId} className="block text-xs font-sans font-semibold text-[#D4C5A9] mb-1">
                        Contact Phone Number *
                      </label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-[#A09885] absolute left-3 top-3" />
                        <input
                          id={phoneInputId}
                          type="tel"
                          required
                          value={customerPhone}
                          onChange={(e) => setCustomerPhone(e.target.value)}
                          placeholder="(000) 000-0000"
                          className="w-full bg-[#1A1A1A] border border-[#333] focus:border-[#C5A059] text-[#F9F6F0] text-sm rounded-sm pl-9 pr-3 py-2.5 focus:outline-none"
                        />
                      </div>
                      {formErrors.phone && <p className="text-[11px] text-red-400 mt-1">{formErrors.phone}</p>}
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor={emailInputId} className="block text-xs font-sans font-semibold text-[#D4C5A9] mb-1">
                      Email Address (for confirmation) *
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-[#A09885] absolute left-3 top-3" />
                      <input
                        id={emailInputId}
                        type="email"
                        required
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        placeholder="name@example.com"
                        className="w-full bg-[#1A1A1A] border border-[#333] focus:border-[#C5A059] text-[#F9F6F0] text-sm rounded-sm pl-9 pr-3 py-2.5 focus:outline-none"
                      />
                    </div>
                    {formErrors.email && <p className="text-[11px] text-red-400 mt-1">{formErrors.email}</p>}
                  </div>

                  {/* Drink Preference on arrival */}
                  <div>
                    <label htmlFor={drinkSelectId} className="block text-xs font-sans font-semibold text-[#D4C5A9] mb-1 flex items-center gap-1.5">
                      <Coffee className="w-3.5 h-3.5 text-[#C5A059]" />
                      Complimentary Arrival Beverage
                    </label>
                    <select
                      id={drinkSelectId}
                      value={drinkPreference}
                      onChange={(e) => setDrinkPreference(e.target.value)}
                      className="w-full bg-[#1A1A1A] border border-[#333] focus:border-[#C5A059] text-[#F9F6F0] text-sm rounded-sm px-3 py-2.5 focus:outline-none cursor-pointer"
                    >
                      <option value="Herbal Tea">Herbal Tea</option>
                      <option value="Black Coffee">Black Coffee / Espresso</option>
                      <option value="Sparkling Water">Chilled Sparkling Water</option>
                      <option value="Still Water">Still Water</option>
                      <option value="No Drink">No drink needed, thanks</option>
                    </select>
                  </div>

                  {/* Special Notes */}
                  <div>
                    <label htmlFor={notesTextareaId} className="block text-xs font-sans font-semibold text-[#D4C5A9] mb-1">
                      Additional Notes (Optional)
                    </label>
                    <textarea
                      id={notesTextareaId}
                      rows={2}
                      value={specialNotes}
                      onChange={(e) => setSpecialNotes(e.target.value)}
                      placeholder="Add any helpful preferences or requests..."
                      className="w-full bg-[#1A1A1A] border border-[#333] focus:border-[#C5A059] text-[#F9F6F0] text-sm rounded-sm p-3 focus:outline-none"
                    ></textarea>
                  </div>

                  {/* Guarantee Box */}
                  <div className="bg-[#141414] border border-[#222] p-3 rounded-sm flex items-start gap-2 text-xs text-[#A09885]">
                    <Sparkles className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                    <span>
                      Free cancellation or reschedule up to 2 hours before your appointment. A confirmation message is provided upon booking.
                    </span>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-[#C5A059] hover:bg-[#D8B46B] text-[#141414] font-sans font-bold text-base py-3.5 px-6 rounded-sm transition-all duration-200 shadow-xl flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-[#141414] border-t-transparent rounded-full animate-spin"></div>
                          Confirming Your Reservation...
                        </>
                      ) : (
                        <>
                          <Calendar className="w-5 h-5" />
                          Confirm Reservation ($5 Deposit)
                        </>
                      )}
                    </button>
                  </div>

                </form>

              </div>

            </div>
          )}

          {/* ================= STEP 4: SUCCESS CONFIRMATION STATE ================= */}
          {currentStep === 4 && (
            <div className="text-center py-8 space-y-6 animate-in zoom-in-95 duration-300">

              <div className="w-16 h-16 bg-[#C5A059]/20 border border-[#C5A059] text-[#C5A059] rounded-full flex items-center justify-center mx-auto shadow-lg">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div>
                <span className="text-xs uppercase tracking-[0.2em] font-sans text-[#C5A059] font-bold block mb-1">
                  Reservation Confirmed
                </span>
                <h3 className="font-serif text-3xl font-bold text-[#F9F6F0]">
                  We look forward to seeing you, {customerName}!
                </h3>
                <p className="text-sm font-sans text-[#D4C5A9] mt-2 max-w-lg mx-auto">
                  Your appointment is saved at <span className="text-[#C5A059] font-semibold">{LOCATION_INFO.shortAddress}</span>. This is a placeholder confirmation view.
                </p>
              </div>

              {/* Reference Card */}
              <div className="max-w-md mx-auto bg-[#1F1D18] border border-[#3D3323] p-5 rounded-sm text-left space-y-3 font-sans text-sm">
                <div className="flex justify-between items-center border-b border-[#3D3323] pb-2">
                  <span className="text-xs text-[#888]">Reservation Reference</span>
                  <span className="font-mono text-base font-bold text-[#C5A059] tabular-nums">{bookingRef}</span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="text-[#888] block">Option</span>
                    <span className="font-semibold text-[#F9F6F0]">{selectedService.name}</span>
                  </div>
                  <div>
                    <span className="text-[#888] block">Date</span>
                    <span className="font-semibold text-[#F9F6F0]">{selectedDate.dateFormatted}</span>
                  </div>
                  <div>
                    <span className="text-[#888] block">Time Slot</span>
                    <span className="font-semibold text-[#C5A059] tabular-nums">{selectedTimeSlot?.time} {selectedTimeSlot?.period}</span>
                  </div>
                  <div className="col-span-2 pt-2 border-t border-[#2A241A]">
                    <span className="text-[#888] block">Arrival Beverage</span>
                    <span className="font-semibold text-[#F9F6F0]">{drinkPreference}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap justify-center gap-4 pt-2">
                <button
                  onClick={handleDownloadCalendar}
                  className="bg-[#C5A059] hover:bg-[#D8B46B] text-[#141414] font-sans font-semibold text-xs sm:text-sm px-5 py-2.5 rounded-sm flex items-center gap-2 shadow-md cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  Download .ICS Calendar Invite
                </button>

                <a
                  href={`https://wa.me/${LOCATION_INFO.whatsappFormatted}?text=${encodeURIComponent(`Hello, I have booked reservation #${bookingRef} for ${selectedDate.dateFormatted} at ${selectedTimeSlot?.time}.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#1A1A1A] hover:bg-[#242424] text-[#F9F6F0] border border-[#3A3A3A] font-sans font-medium text-xs sm:text-sm px-5 py-2.5 rounded-sm flex items-center gap-2 cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4 text-emerald-400" />
                  Send Reminder Message
                </a>

                <button
                  onClick={() => {
                    setCurrentStep(1);
                    setCustomerName('');
                  }}
                  className="bg-[#222] hover:bg-[#333] text-[#A09885] font-sans text-xs px-4 py-2.5 rounded-sm cursor-pointer"
                >
                  Book Another Appointment
                </button>
              </div>

            </div>
          )}

        </div>

      </div>
    </section>
  );
}
