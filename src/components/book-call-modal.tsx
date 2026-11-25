'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Clock, Phone, Mail, CheckCircle2, ArrowLeft, ShieldCheck, User, Home, Layers } from 'lucide-react';
import confetti from 'canvas-confetti';

interface BookCallModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMaterial?: string;
  initialSqFt?: number;
  initialService?: string;
}

export function BookCallModal({
  isOpen,
  onClose,
  initialMaterial,
  initialSqFt,
  initialService,
}: BookCallModalProps) {
  const [step, setStep] = useState<number>(1);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitError, setSubmitError] = useState<string>('');
  const [bookingSuccess, setBookingSuccess] = useState<boolean>(false);
  const [confirmedBookingId, setConfirmedBookingId] = useState<string>('');

  const [projectType, setProjectType] = useState<string>(initialService || 'Kitchen Countertops & Waterfall Island');
  const [consultationType, setConsultationType] = useState<string>('15-Min Phone Estimation');
  const [selectedDate, setSelectedDate] = useState<string>('Tomorrow');
  const [selectedTime, setSelectedTime] = useState<string>('10:00 AM - 10:30 AM');
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [zipCode, setZipCode] = useState<string>('');
  const [materialPreference, setMaterialPreference] = useState<string>(initialMaterial || 'Calcatta Extra (Vitrified Porcelain)');
  const [estimatedSqFt, setEstimatedSqFt] = useState<number>(initialSqFt || 45);
  const [notes, setNotes] = useState<string>('');

  useEffect(() => {
    if (initialMaterial) setMaterialPreference(initialMaterial);
    if (initialSqFt) setEstimatedSqFt(initialSqFt);
    if (initialService) setProjectType(initialService);
  }, [initialMaterial, initialSqFt, initialService]);

  const fireCelebration = () => {
    try {
      confetti({
        particleCount: 90,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#1A1A1A', '#8A6A3F', '#D9C4A0'],
      });
    } catch {}
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone) return;

    setIsSubmitting(true);
    setSubmitError('');
    try {
      const res = await fetch('/api/book-call', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          phone,
          projectType,
          consultationType,
          preferredDate: selectedDate,
          timeSlot: selectedTime,
          zipCode,
          materialPreference,
          estimatedSqFt,
          notes,
        }),
      });

      const result = await res.json();
      if (res.ok && result.success) {
        setConfirmedBookingId(result.bookingId);
        setBookingSuccess(true);
        fireCelebration();
      } else {
        setSubmitError(result.error || 'Your request did not go through. Check the fields and send it again.');
      }
    } catch {
      setSubmitError('Your request did not go through. Check your connection and send it again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setStep(1);
    setBookingSuccess(false);
    onClose();
  };

  if (!isOpen) return null;

  const dateOptions = [
    { label: 'Today (Priority)', sub: 'Fast Track', value: 'Today' },
    { label: 'Tomorrow', sub: 'Most Popular', value: 'Tomorrow' },
    { label: 'In 2 Days', sub: 'Flexible', value: 'In 2 Days' },
    { label: 'This Weekend', sub: 'Saturday', value: 'This Weekend' },
  ];

  const timeOptions = [
    '09:30 AM - 10:00 AM',
    '11:00 AM - 11:30 AM',
    '01:30 PM - 02:00 PM',
    '03:30 PM - 04:00 PM',
    '05:00 PM - 05:30 PM',
    '06:30 PM - 07:00 PM',
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/70 backdrop-blur-sm"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className="relative w-full max-w-2xl bg-[#FAF8F5] border border-[#1A1A1A]/10 shadow-2xl overflow-hidden z-10 my-8"
        >
          {/* Top Black Bar */}
          <div className="h-px w-full bg-[#1A1A1A]/15" />

          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-[#6C6863] hover:text-[#1A1A1A] transition cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>

          {!bookingSuccess ? (
            <div className="p-6 sm:p-10">
              {/* Header */}
              <div className="mb-6">
                <div className="text-[11px] font-medium tracking-[0.25em] uppercase text-bronze mb-1">
                  FREE 1-ON-1 PORCELAIN SURFACE CONSULTATION
                </div>
                <h3 className="text-2xl sm:text-3xl font-serif font-normal text-[#1A1A1A] tracking-tight">
                  Schedule Your Porcelain Surface Consultation
                </h3>
                <p className="text-xs text-[#6C6863] mt-1">
                  Talk to a porcelain specialist about your layout, match backsplash tiles to the slab veining, and get direct pricing for your project.
                </p>
              </div>

              {/* Progress Steps */}
              <div className="flex items-center justify-between mb-6 pb-3 border-b border-[#1A1A1A]/10 text-xs font-medium">
                {[
                  { num: 1, title: 'Project Scope' },
                  { num: 2, title: 'Date & Time' },
                  { num: 3, title: 'Your Details' },
                ].map((s) => (
                  <div key={s.num} className="flex items-center gap-2">
                    <span
                      className={`w-6 h-6 flex items-center justify-center text-xs font-medium rounded-full ${
                        step >= s.num ? 'bg-[#1A1A1A] text-white' : 'bg-[#EFEAE2] text-[#766A60]'
                      }`}
                    >
                      {s.num}
                    </span>
                    <span className={step >= s.num ? 'text-[#1A1A1A] font-medium' : 'text-[#766A60]'}>
                      {s.title}
                    </span>
                  </div>
                ))}
              </div>

              {/* Step 1: Project Scope */}
              {step === 1 && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium uppercase tracking-[0.18em] text-[#1A1A1A] mb-2">
                      Select your porcelain countertop or tile project:
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {[
                        'Kitchen Porcelain Countertops & Waterfall Island',
                        'Designer Backsplash Porcelain Tiles & Accent Walls',
                        'Turnkey Package: Porcelain Countertops + Backsplash Tiles',
                        'Bathroom Porcelain Vanity & Shower Slabs',
                        'Large-Format Porcelain Slabs (600x1200mm)',
                        'Full Home Vitrified Porcelain Package',
                      ].map((item) => (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setProjectType(item)}
                          className={`p-3 text-left text-xs border transition ${
                            projectType === item
                              ? 'border-[#1A1A1A] bg-white font-medium text-[#1A1A1A] ring-1 ring-[#1A1A1A]'
                              : 'border-[#1A1A1A]/10 bg-white text-[#4A4642] hover:border-[#1A1A1A]/40'
                          }`}
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <div>
                      <label className="block text-xs font-medium uppercase tracking-[0.18em] text-[#1A1A1A] mb-1.5">
                        Material Preference
                      </label>
                      <select
                        value={materialPreference}
                        onChange={(e) => setMaterialPreference(e.target.value)}
                        className="w-full bg-white border border-[#1A1A1A]/15 p-2.5 text-xs text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A]"
                      >
                        <option value="Calcatta Extra (High-Gloss Vitrified Porcelain)">Calcatta Extra (White & Gold Vein)</option>
                        <option value="Brazilian Amazonite (Crystal Porcelain Slabs)">Brazilian Amazonite (Turquoise Glaze)</option>
                        <option value="Volcano Green (Emerald Vitrified Porcelain)">Volcano Green (Alpine Forest)</option>
                        <option value="Fuji Gold (Black & 24k Gold Vitrified Porcelain)">Fuji Gold (Obsidian & Gold)</option>
                        <option value="Grigio Collemandian (European Vitrified Porcelain)">Grigio Collemandian (Dove Grey)</option>
                        <option value="Emperadore Brown (High-Gloss Porcelain)">Emperadore Brown (Mocha Marble Vein)</option>
                        <option value="Matching Porcelain Tiles (600x1200mm / 600x600mm)">Matching Porcelain Tiles (600x1200mm)</option>
                        <option value="Not sure - Need Porcelain Surface Advice">Need Porcelain Surface Advice</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-medium uppercase tracking-[0.18em] text-[#1A1A1A] mb-1.5">
                        Approx. Square Footage ({estimatedSqFt} sq ft)
                      </label>
                      <div className="flex items-center gap-3">
                        <input
                          type="range"
                          min={15}
                          max={150}
                          step={5}
                          value={estimatedSqFt}
                          onChange={(e) => setEstimatedSqFt(Number(e.target.value))}
                          className="w-full h-2 bg-[#1A1A1A]/15 cursor-pointer accent-[#1A1A1A]"
                        />
                        <span className="text-xs font-medium tabular-nums text-[#1A1A1A] bg-white px-2 py-1 border border-[#1A1A1A]/15 shrink-0">
                          {estimatedSqFt} sf
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 flex justify-end">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="px-6 py-3 bg-[#1A1A1A] hover:bg-black text-white font-medium text-xs uppercase tracking-[0.2em] cursor-pointer flex items-center gap-2 transition"
                    >
                      <span>Next: Date &amp; Time</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Step 2: Time & Format */}
              {step === 2 && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium uppercase tracking-[0.18em] text-[#1A1A1A] mb-2">
                      Preferred Day
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {dateOptions.map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => setSelectedDate(opt.value)}
                          className={`p-2.5 text-center border text-xs transition ${
                            selectedDate === opt.value
                              ? 'border-[#1A1A1A] bg-[#1A1A1A] text-white font-medium'
                              : 'border-[#1A1A1A]/10 bg-white text-[#4A4642] hover:border-[#1A1A1A]/40'
                          }`}
                        >
                          <div>{opt.label}</div>
                          <div className={`text-[11px] ${selectedDate === opt.value ? 'text-white/70' : 'text-[#766A60]'}`}>
                            {opt.sub}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium uppercase tracking-[0.18em] text-[#1A1A1A] mb-2">
                      Preferred Time Slot (Your Local Time)
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {timeOptions.map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setSelectedTime(t)}
                          className={`p-2 text-center border text-xs transition ${
                            selectedTime === t
                              ? 'border-[#1A1A1A] bg-[#1A1A1A] text-white font-medium'
                              : 'border-[#1A1A1A]/10 bg-white text-[#4A4642] hover:border-[#1A1A1A]/40'
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 flex justify-between items-center">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="px-4 py-2 border border-[#1A1A1A]/15 text-[#4A4642] hover:text-[#1A1A1A] hover:border-[#1A1A1A]/40 text-xs font-medium flex items-center gap-1.5 transition"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Back</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="px-6 py-3 bg-[#1A1A1A] hover:bg-black text-white font-medium text-xs uppercase tracking-[0.2em] cursor-pointer flex items-center gap-2 transition"
                    >
                      <span>Next: Contact Details</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Step 3: Contact & Submit */}
              {step === 3 && (
                <form onSubmit={handleSubmit} className="space-y-3.5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium uppercase tracking-[0.18em] text-[#1A1A1A] mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-white border border-[#1A1A1A]/15 px-3 py-2 text-xs text-[#1A1A1A] placeholder-[#766A60] focus:outline-none focus:border-[#1A1A1A]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium uppercase tracking-[0.18em] text-[#1A1A1A] mb-1">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="(555) 000-0000"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-white border border-[#1A1A1A]/15 px-3 py-2 text-xs text-[#1A1A1A] placeholder-[#766A60] focus:outline-none focus:border-[#1A1A1A]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium uppercase tracking-[0.18em] text-[#1A1A1A] mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="john@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-white border border-[#1A1A1A]/15 px-3 py-2 text-xs text-[#1A1A1A] placeholder-[#766A60] focus:outline-none focus:border-[#1A1A1A]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium uppercase tracking-[0.18em] text-[#1A1A1A] mb-1">
                        Project Zip Code *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="78701"
                        value={zipCode}
                        onChange={(e) => setZipCode(e.target.value)}
                        className="w-full bg-white border border-[#1A1A1A]/15 px-3 py-2 text-xs text-[#1A1A1A] placeholder-[#766A60] focus:outline-none focus:border-[#1A1A1A]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium uppercase tracking-[0.18em] text-[#1A1A1A] mb-1">
                      Room sizes or slabs you like
                    </label>
                    <textarea
                      rows={2}
                      placeholder="e.g. Need mitered waterfall edge on our 10ft island, looking at Calacatta Quartz."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full bg-white border border-[#1A1A1A]/15 p-2.5 text-xs text-[#1A1A1A] placeholder-[#766A60] focus:outline-none focus:border-[#1A1A1A]"
                    />
                  </div>

                  <div className="p-3 bg-[#F3EFE8] border border-[#1A1A1A]/10 text-xs flex items-center justify-between">
                    <div>
                      <span className="text-[#6C6863]">Selected Appointment:</span>{' '}
                      <span className="font-medium text-[#1A1A1A]">{consultationType} on {selectedDate} @ {selectedTime}</span>
                    </div>
                    <span className="text-bronze font-medium uppercase tracking-[0.2em] text-[11px]">100% Free</span>
                  </div>

                  {submitError && (
                    <p role="alert" className="text-xs text-red-800">
                      {submitError}
                    </p>
                  )}

                  <div className="pt-2 flex justify-between items-center">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="px-4 py-2 border border-[#1A1A1A]/15 text-[#4A4642] hover:text-[#1A1A1A] hover:border-[#1A1A1A]/40 text-xs font-medium flex items-center gap-1.5 transition cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Back</span>
                    </button>
                    <motion.button
                      whileHover={{ y: -2, scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                      type="submit"
                      disabled={isSubmitting}
                      className="shimmer-liquid-sheen relative overflow-hidden px-7 py-3 bg-[#1A1A1A] hover:bg-black text-white font-medium text-xs uppercase tracking-[0.2em] cursor-pointer flex items-center gap-2 transition shadow-lg hover:shadow-2xl disabled:opacity-50 cursor-pointer"
                    >
                      {isSubmitting ? (
                        <span>Reserving Slot...</span>
                      ) : (
                        <>
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Confirm &amp; Book Consultation</span>
                        </>
                      )}
                    </motion.button>
                  </div>
                </form>
              )}
            </div>
          ) : (
            /* Confirmation Screen */
            <div className="p-8 sm:p-12 text-center">
              <div className="w-14 h-14 bg-bronze/10 text-bronze border border-bronze/30 rounded-full mx-auto flex items-center justify-center mb-4">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div className="text-[11px] font-medium uppercase tracking-[0.25em] text-bronze mb-2">
                BOOKING REFERENCE: #{confirmedBookingId}
              </div>

              <h3 className="text-2xl font-serif font-normal text-[#1A1A1A] mb-2">
                Your call request is in
              </h3>

              <p className="text-xs text-[#6C6863] max-w-md mx-auto mb-6">
                Thank you, <strong>{name}</strong>. We will confirm your slot for{' '}
                <strong>{selectedDate} ({selectedTime})</strong> by email at <u>{email}</u> within one business day.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href="tel:18005557522"
                  className="w-full sm:w-auto px-5 py-2.5 bg-white hover:bg-[#F3EFE8] text-[#1A1A1A] text-xs font-medium border border-[#1A1A1A]/15 flex items-center justify-center gap-2"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call Us Now: (800) 555-SLAB</span>
                </a>
                <button
                  onClick={resetForm}
                  className="w-full sm:w-auto px-6 py-2.5 bg-[#1A1A1A] hover:bg-black text-white cursor-pointer text-xs font-medium uppercase tracking-[0.2em]"
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
