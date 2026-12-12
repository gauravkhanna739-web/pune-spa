import React, {useEffect, useState} from 'react';
import {Check, Phone, X} from 'lucide-react';
import {SPA_INFO, TREATMENTS} from '../data/spaData';
import {trackSpaEvent} from '../lib/gtag';

export interface SavedBooking {
  id: string;
  treatmentId: string;
  treatmentName: string;
  duration: number;
  date: string;
  timeSlot: string;
  guestName: string;
  guestPhone: string;
  pressure: 'Gentle' | 'Medium' | 'Firm';
  therapistPreference: 'Female Therapist' | 'Any Therapist';
  createdAt: string;
}

interface BookingDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  initialTreatmentId?: string;
  initialDuration?: number;
  initialTimeSlot?: string;
  bookings: SavedBooking[];
  onCreateBooking: (booking: SavedBooking) => void;
  onCancelBooking: (id: string) => void;
}

const TIME_SLOTS_24H = [
  '12:30 AM (Late Night)',
  '03:00 AM (Quiet Suite)',
  '07:00 AM (Morning)',
  '09:30 AM (Morning)',
  '11:00 AM (Midday)',
  '01:00 PM (Peak Hour)',
  '03:30 PM (Afternoon)',
  '06:00 PM (Evening)',
  '08:30 PM (Evening)',
  '10:30 PM (Night)',
];

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function BookingDrawer({
  isOpen,
  onClose,
  initialTreatmentId,
  initialDuration,
  initialTimeSlot,
  bookings,
  onCreateBooking,
  onCancelBooking,
}: BookingDrawerProps) {
  const [viewMode, setViewMode] = useState<'form' | 'list' | 'confirmed'>('form');
  const [treatmentId, setTreatmentId] = useState(initialTreatmentId || TREATMENTS[0].id);
  const [duration, setDuration] = useState<number>(
    initialDuration || TREATMENTS[0].durations[0],
  );
  const [date, setDate] = useState<string>(getTodayIso);
  const [timeSlot, setTimeSlot] = useState<string>(TIME_SLOTS_24H[3]);
  const [pressure, setPressure] = useState<'Gentle' | 'Medium' | 'Firm'>('Medium');
  const [therapistPreference, setTherapistPreference] = useState<
    'Female Therapist' | 'Any Therapist'
  >('Female Therapist');
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [latestBooking, setLatestBooking] = useState<SavedBooking | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    if (initialTreatmentId) {
      setTreatmentId(initialTreatmentId);
      const found = TREATMENTS.find((t) => t.id === initialTreatmentId);
      if (found) {
        const matchDur =
          initialDuration && found.durations.includes(initialDuration)
            ? initialDuration
            : found.durations[0];
        setDuration(matchDur);
      }
    }
    if (initialTimeSlot) {
      const matched = TIME_SLOTS_24H.find((slot) =>
        slot.toLowerCase().includes(initialTimeSlot.toLowerCase().replace(':00', '')),
      );
      if (matched) {
        setTimeSlot(matched);
      } else if (initialTimeSlot.includes('1 PM')) {
        setTimeSlot('01:00 PM (Peak Hour)');
      } else if (initialTimeSlot.includes('12 AM')) {
        setTimeSlot('12:30 AM (Late Night)');
      } else if (initialTimeSlot.includes('4 AM')) {
        setTimeSlot('03:00 AM (Quiet Suite)');
      } else if (initialTimeSlot.includes('8 AM')) {
        setTimeSlot('07:00 AM (Morning)');
      } else if (initialTimeSlot.includes('10 AM')) {
        setTimeSlot('09:30 AM (Morning)');
      } else if (initialTimeSlot.includes('12 PM')) {
        setTimeSlot('11:00 AM (Midday)');
      } else if (initialTimeSlot.includes('3 PM')) {
        setTimeSlot('03:30 PM (Afternoon)');
      } else if (initialTimeSlot.includes('6 PM')) {
        setTimeSlot('06:00 PM (Evening)');
      } else if (initialTimeSlot.includes('9 PM')) {
        setTimeSlot('08:30 PM (Evening)');
      }
    }
    setViewMode('form');
    setFormError(null);
  }, [isOpen, initialTreatmentId, initialDuration, initialTimeSlot]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const selectedTreatment =
    TREATMENTS.find((t) => t.id === treatmentId) ?? TREATMENTS[0];
  const selectedDuration = selectedTreatment.durations.includes(duration)
    ? duration
    : selectedTreatment.durations[0];

  const handleTreatmentChange = (nextId: string) => {
    setTreatmentId(nextId);
    const found = TREATMENTS.find((t) => t.id === nextId);
    if (found) {
      setDuration(found.durations[0]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedName = guestName.trim();
    const digitsOnly = guestPhone.replace(/\D/g, '');
    if (cleanedName.length < 2) {
      setFormError('Please enter your name for the suite reservation.');
      return;
    }
    if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      setFormError('Please enter a valid 10-digit mobile number.');
      return;
    }
    setFormError(null);

    const newBooking: SavedBooking = {
      id: `BSP-${Math.floor(1000 + Math.random() * 9000)}`,
      treatmentId: selectedTreatment.id,
      treatmentName: selectedTreatment.name,
      duration: selectedDuration,
      date,
      timeSlot,
      guestName: cleanedName,
      guestPhone: guestPhone.trim(),
      pressure,
      therapistPreference,
      createdAt: new Date().toISOString(),
    };
    onCreateBooking(newBooking);
    trackSpaEvent('booking_request_submitted', {
      treatment_id: newBooking.treatmentId,
      duration_min: newBooking.duration,
      time_slot: newBooking.timeSlot,
    });
    setLatestBooking(newBooking);
    setViewMode('confirmed');
    setGuestName('');
    setGuestPhone('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-drawer-title"
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
      <aside className="relative z-10 w-full max-w-lg bg-[#0A0A09] h-full flex flex-col border-l border-[#2B261D] shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 px-6 py-5 bg-[#131210] border-b border-[#2B261D]">
          <div>
            <p className="text-xs text-[#D4AF37]">Open 24 Hours · Kharadi, Pune</p>
            <h2
              id="booking-drawer-title"
              className="font-display text-2xl font-medium text-[#F4EFE6]"
            >
              Reserve a Therapy Suite
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close reservation drawer"
            className="w-10 h-10 flex items-center justify-center text-[#B6AD9C] hover:text-[#F4EFE6] border border-[#2B261D] bg-[#0A0A09] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D4AF37]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Mode Switch */}
        <div className="px-6 pt-4 pb-3 bg-[#131210] border-b border-[#2B261D] flex items-center justify-between gap-4">
          <div className="flex items-center gap-1 p-1 bg-[#0A0A09] border border-[#2B261D]">
            <button
              type="button"
              onClick={() => setViewMode('form')}
              className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'form' || viewMode === 'confirmed'
                  ? 'bg-[#D4AF37] text-[#0A0A09]'
                  : 'text-[#B6AD9C] hover:text-[#F4EFE6]'
              }`}
            >
              New Request
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                viewMode === 'list'
                  ? 'bg-[#D4AF37] text-[#0A0A09]'
                  : 'text-[#B6AD9C] hover:text-[#F4EFE6]'
              }`}
            >
              Saved ({bookings.length})
            </button>
          </div>
          <a
            href={SPA_INFO.phoneHref}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D4AF37] hover:text-[#E3C152] whitespace-nowrap shrink-0 tabular-nums"
          >
            <Phone className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{SPA_INFO.phoneDisplay}</span>
          </a>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {viewMode === 'confirmed' && latestBooking && (
            <div className="bg-[#131210] border border-[#2B261D] p-6 space-y-5">
              <div className="flex items-start gap-3">
                <span className="w-8 h-8 flex items-center justify-center bg-[#D4AF37] text-[#0A0A09] shrink-0 mt-0.5">
                  <Check className="w-4 h-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs text-[#D4AF37] tabular-nums">
                    Reference {latestBooking.id}
                  </p>
                  <h3 className="font-display text-2xl font-medium text-[#F4EFE6]">
                    Suite Request Recorded
                  </h3>
                </div>
              </div>

              <p className="text-sm text-[#B6AD9C] leading-relaxed">
                Your session preferences are saved below. Call our 24-hour desk directly at{' '}
                <a
                  href={SPA_INFO.phoneHref}
                  className="text-[#D4AF37] font-medium underline underline-offset-2 tabular-nums"
                >
                  {SPA_INFO.phoneDisplay}
                </a>{' '}
                for suite confirmation and reception details.
              </p>

              <dl className="border-t border-b border-[#2B261D] divide-y divide-[#2B261D] text-sm">
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#B6AD9C]">Treatment</dt>
                  <dd className="font-medium text-[#F4EFE6] text-right">
                    {latestBooking.treatmentName}
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#B6AD9C]">Session Duration</dt>
                  <dd className="font-medium text-[#D4AF37] tabular-nums">
                    {latestBooking.duration} minutes
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#B6AD9C]">Preferred Window</dt>
                  <dd className="font-medium text-[#F4EFE6] tabular-nums text-right">
                    {latestBooking.date} · {latestBooking.timeSlot}
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#B6AD9C]">Therapist &amp; Pressure</dt>
                  <dd className="font-medium text-[#F4EFE6] text-right">
                    {latestBooking.therapistPreference} · {latestBooking.pressure}
                  </dd>
                </div>
              </dl>

              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href={SPA_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold bg-[#D4AF37] text-[#0A0A09] hover:bg-[#E3C152] transition-colors whitespace-nowrap shrink-0"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Call Desk to Confirm</span>
                </a>
                <button
                  type="button"
                  onClick={() => setViewMode('form')}
                  className="px-4 py-2.5 text-sm font-medium border border-[#2B261D] bg-[#1B1916] text-[#F4EFE6] hover:border-[#D4AF37] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Book Another
                </button>
              </div>
            </div>
          )}

          {viewMode === 'list' && (
            <div className="space-y-4">
              {bookings.length === 0 ? (
                <div className="bg-[#131210] border border-[#2B261D] p-8 text-center">
                  <p className="font-display text-xl text-[#F4EFE6] mb-2">
                    No saved suite requests yet
                  </p>
                  <p className="text-sm text-[#B6AD9C] mb-5">
                    Select any massage or therapy and preferred 24-hour time slot.
                  </p>
                  <button
                    type="button"
                    onClick={() => setViewMode('form')}
                    className="px-4 py-2.5 text-sm font-semibold bg-[#D4AF37] text-[#0A0A09] hover:bg-[#E3C152] transition-colors cursor-pointer"
                  >
                    Create Reservation Request
                  </button>
                </div>
              ) : (
                bookings.map((item) => (
                  <div
                    key={item.id}
                    className="bg-[#131210] border border-[#2B261D] p-5 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs text-[#D4AF37] tabular-nums">
                          {item.id} · {item.date}
                        </p>
                        <h3 className="font-medium text-[#F4EFE6] text-base mt-0.5">
                          {item.treatmentName}
                        </h3>
                      </div>
                      <span className="text-xs font-semibold text-[#D4AF37] tabular-nums shrink-0">
                        {item.duration} min
                      </span>
                    </div>
                    <p className="text-xs text-[#B6AD9C] tabular-nums">
                      {item.timeSlot} · {item.therapistPreference} · {item.pressure}
                    </p>
                    <div className="pt-2 border-t border-[#2B261D] flex items-center justify-between gap-4">
                      <span className="text-xs text-[#B6AD9C]">
                        Guest: {item.guestName}
                      </span>
                      <button
                        type="button"
                        onClick={() => onCancelBooking(item.id)}
                        className="text-xs font-medium text-[#B6AD9C] hover:text-[#F4EFE6] underline underline-offset-2 cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {viewMode === 'form' && (
            <form onSubmit={handleSubmit} className="space-y-5">
              {formError && (
                <div
                  role="alert"
                  className="bg-[#1B1916] border border-[#D4AF37] px-4 py-3 text-sm text-[#F4EFE6]"
                >
                  {formError}
                </div>
              )}

              <div>
                <label
                  htmlFor="booking-treatment"
                  className="block text-xs font-medium text-[#F4EFE6] mb-2"
                >
                  Treatment
                </label>
                <select
                  id="booking-treatment"
                  value={treatmentId}
                  onChange={(e) => handleTreatmentChange(e.target.value)}
                  className="w-full bg-[#131210] border border-[#2B261D] px-3.5 py-2.5 text-sm text-[#F4EFE6] focus-visible:outline-2 focus-visible:outline-[#D4AF37]"
                >
                  {TREATMENTS.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.indexLabel}. {t.name} ({t.category})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <span className="block text-xs font-medium text-[#F4EFE6] mb-2">
                  Session Duration
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {selectedTreatment.durations.map((dur) => {
                    const active = dur === selectedDuration;
                    return (
                      <button
                        key={dur}
                        type="button"
                        onClick={() => setDuration(dur)}
                        className={`px-3 py-2.5 text-center border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#D4AF37] border-[#D4AF37] text-[#0A0A09]'
                            : 'bg-[#131210] border-[#2B261D] text-[#F4EFE6] hover:border-[#D4AF37]'
                        }`}
                      >
                        <span className="block text-sm font-semibold tabular-nums">
                          {dur} min
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="booking-date"
                    className="block text-xs font-medium text-[#F4EFE6] mb-2"
                  >
                    Preferred Date
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    min={getTodayIso()}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    required
                    className="w-full bg-[#131210] border border-[#2B261D] px-3.5 py-2.5 text-sm text-[#F4EFE6] tabular-nums [color-scheme:dark] focus-visible:outline-2 focus-visible:outline-[#D4AF37]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="booking-time"
                    className="block text-xs font-medium text-[#F4EFE6] mb-2"
                  >
                    Arrival Window (24h)
                  </label>
                  <select
                    id="booking-time"
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="w-full bg-[#131210] border border-[#2B261D] px-3.5 py-2.5 text-sm text-[#F4EFE6] tabular-nums focus-visible:outline-2 focus-visible:outline-[#D4AF37]"
                  >
                    {TIME_SLOTS_24H.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {timeSlot.includes('01:00 PM') && (
                <p className="text-xs text-[#B6AD9C] bg-[#131210] px-3.5 py-2.5 border border-[#2B261D]">
                  1 PM is usually our busiest hour of the day. Reserving ahead ensures your suite
                  is held without waiting.
                </p>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <span className="block text-xs font-medium text-[#F4EFE6] mb-2">
                    Therapist Preference
                  </span>
                  <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#131210] border border-[#2B261D]">
                    {(['Female Therapist', 'Any Therapist'] as const).map((pref) => (
                      <button
                        key={pref}
                        type="button"
                        onClick={() => setTherapistPreference(pref)}
                        className={`py-2 px-2 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                          therapistPreference === pref
                            ? 'bg-[#D4AF37] text-[#0A0A09]'
                            : 'text-[#B6AD9C] hover:text-[#F4EFE6]'
                        }`}
                      >
                        {pref === 'Female Therapist' ? 'Female' : 'Any'}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-medium text-[#F4EFE6] mb-2">
                    Pressure
                  </span>
                  <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#131210] border border-[#2B261D]">
                    {(['Gentle', 'Medium', 'Firm'] as const).map((level) => (
                      <button
                        key={level}
                        type="button"
                        onClick={() => setPressure(level)}
                        className={`py-2 text-xs font-medium transition-colors cursor-pointer ${
                          pressure === level
                            ? 'bg-[#D4AF37] text-[#0A0A09]'
                            : 'text-[#B6AD9C] hover:text-[#F4EFE6]'
                        }`}
                      >
                        {level}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-xs font-medium text-[#F4EFE6] mb-2"
                  >
                    Full Name
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="e.g. Ananya Joshi"
                    required
                    className="w-full bg-[#131210] border border-[#2B261D] px-3.5 py-2.5 text-sm text-[#F4EFE6] placeholder:text-[#6E675A] focus-visible:outline-2 focus-visible:outline-[#D4AF37]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="booking-phone"
                    className="block text-xs font-medium text-[#F4EFE6] mb-2"
                  >
                    Mobile Number
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    value={guestPhone}
                    onChange={(e) => setGuestPhone(e.target.value)}
                    placeholder="e.g. 98230 12345"
                    required
                    className="w-full bg-[#131210] border border-[#2B261D] px-3.5 py-2.5 text-sm text-[#F4EFE6] tabular-nums placeholder:text-[#6E675A] focus-visible:outline-2 focus-visible:outline-[#D4AF37]"
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-[#2B261D] flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-[#B6AD9C]">Selected Session</p>
                  <p className="text-sm font-semibold text-[#D4AF37] tabular-nums">
                    {selectedDuration} min · Walk-in &amp; Desk Rates
                  </p>
                </div>
                <button
                  type="submit"
                  className="px-6 py-3 text-sm font-semibold bg-[#D4AF37] text-[#0A0A09] hover:bg-[#E3C152] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
                >
                  Confirm Suite Request
                </button>
              </div>
            </form>
          )}
        </div>
      </aside>
    </div>
  );
}
