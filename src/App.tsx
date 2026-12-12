import React, {useEffect, useMemo, useState} from 'react';
import {
  Bookmark,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Phone,
  Share2,
  Star,
  X,
} from 'lucide-react';
import {BookingDrawer, SavedBooking} from './components/BookingDrawer';
import {PopularTimesChart} from './components/PopularTimesChart';
import {SpaImage} from './components/SpaImage';
import {VicinityMap} from './components/VicinityMap';
import {
  GALLERY_PHOTOS,
  GuestReview,
  INITIAL_REVIEWS,
  SPA_INFO,
  TREATMENTS,
  TreatmentCategory,
} from './data/spaData';
import {trackSpaEvent} from './lib/gtag';

type CategoryFilter = 'All' | TreatmentCategory;

const CATEGORIES: CategoryFilter[] = [
  'All',
  'Body Massage',
  'Thai & Foot',
  'Ayurvedic & Scrub',
  'Couples & 24h',
];

const BOOKINGS_STORAGE_KEY = 'bliss_spa_pune_bookings_v2';
const REVIEWS_STORAGE_KEY = 'bliss_spa_pune_reviews_v1';
const SAVED_STORAGE_KEY = 'bliss_spa_pune_saved_v1';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');
  const [selectedDurations, setSelectedDurations] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {};
    TREATMENTS.forEach((t) => {
      initial[t.id] = t.durations[0];
    });
    return initial;
  });

  const [isSavedPlace, setIsSavedPlace] = useState<boolean>(() => {
    try {
      return localStorage.getItem(SAVED_STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [shareFeedback, setShareFeedback] = useState<string | null>(null);

  const [bookings, setBookings] = useState<SavedBooking[]>(() => {
    try {
      const raw = localStorage.getItem(BOOKINGS_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SavedBooking[]) : [];
    } catch {
      return [];
    }
  });

  const [reviews, setReviews] = useState<GuestReview[]>(() => {
    try {
      const raw = localStorage.getItem(REVIEWS_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as GuestReview[]) : INITIAL_REVIEWS;
    } catch {
      return INITIAL_REVIEWS;
    }
  });

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerTreatmentId, setDrawerTreatmentId] = useState<string | undefined>(undefined);
  const [drawerDuration, setDrawerDuration] = useState<number | undefined>(undefined);
  const [drawerTimeSlot, setDrawerTimeSlot] = useState<string | undefined>(undefined);

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [showAllGallery, setShowAllGallery] = useState(false);

  const [reviewFormOpen, setReviewFormOpen] = useState(false);
  const [reviewAuthor, setReviewAuthor] = useState('');
  const [reviewNeighborhood, setReviewNeighborhood] = useState('');
  const [reviewTreatment, setReviewTreatment] = useState(TREATMENTS[0].name);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewNotice, setReviewNotice] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(bookings));
    } catch {
      // Ignore storage quota errors
    }
  }, [bookings]);

  useEffect(() => {
    try {
      localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(reviews));
    } catch {
      // Ignore storage quota errors
    }
  }, [reviews]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length,
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length,
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex]);

  const filteredTreatments = useMemo(() => {
    if (selectedCategory === 'All') return TREATMENTS;
    return TREATMENTS.filter((t) => t.category === selectedCategory);
  }, [selectedCategory]);

  const averageRating = useMemo(() => {
    if (reviews.length === 0) return '5.0';
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
    return (sum / reviews.length).toFixed(1);
  }, [reviews]);

  const openBooking = (
    treatmentId?: string,
    duration?: number,
    timeSlot?: string,
  ) => {
    trackSpaEvent('reserve_suite_open', {
      treatment_id: treatmentId ?? 'general',
      duration_min: duration ?? 0,
    });
    setDrawerTreatmentId(treatmentId);
    setDrawerDuration(duration);
    setDrawerTimeSlot(timeSlot);
    setDrawerOpen(true);
  };

  const handleToggleSave = () => {
    const next = !isSavedPlace;
    setIsSavedPlace(next);
    try {
      localStorage.setItem(SAVED_STORAGE_KEY, String(next));
    } catch {
      // Ignore
    }
  };

  const handleShare = async () => {
    const shareText = `${SPA_INFO.name} — ${SPA_INFO.hours} · ${SPA_INFO.fullAddress} · ${SPA_INFO.phoneDisplay}`;
    try {
      if (navigator.share) {
        await navigator.share({
          title: SPA_INFO.name,
          text: shareText,
          url: window.location.href,
        });
        setShareFeedback('Shared');
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(`${shareText} (${window.location.href})`);
        setShareFeedback('Address copied');
      } else {
        setShareFeedback('Ready to share');
      }
    } catch {
      setShareFeedback('Address copied');
    }
    window.setTimeout(() => setShareFeedback(null), 2600);
  };

  const handleCreateBooking = (booking: SavedBooking) => {
    setBookings((prev) => [booking, ...prev]);
  };

  const handleCancelBooking = (id: string) => {
    setBookings((prev) => prev.filter((b) => b.id !== id));
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (reviewAuthor.trim().length < 2 || reviewComment.trim().length < 8) {
      setReviewNotice('Please include your name and a brief note about your visit.');
      return;
    }
    const newEntry: GuestReview = {
      id: `rev-${Date.now()}`,
      author: reviewAuthor.trim(),
      neighborhood: reviewNeighborhood.trim() || 'Pune',
      treatment: reviewTreatment,
      rating: reviewRating,
      visitWindow: 'Recent Guest Visit',
      comment: reviewComment.trim(),
    };
    setReviews((prev) => [newEntry, ...prev]);
    setReviewAuthor('');
    setReviewNeighborhood('');
    setReviewComment('');
    setReviewRating(5);
    setReviewFormOpen(false);
    setReviewNotice('Thank you — your note has been added.');
    window.setTimeout(() => setReviewNotice(null), 3200);
  };

  const displayedPhotos = showAllGallery
    ? GALLERY_PHOTOS
    : GALLERY_PHOTOS.slice(0, 4);

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#0A0A09] text-[#F4EFE6]">
      {/* Top Bar: Strictly 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-40 h-16 bg-[#0A0A09]/95 backdrop-blur-sm border-b border-[#2B261D]">
        <div className="max-w-[1200px] mx-auto h-full px-6 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="font-display text-2xl font-semibold tracking-tight text-[#D4AF37] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
          >
            Bliss Spa Pune
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[#B6AD9C]"
          >
            <a
              href="#treatments"
              className="hover:text-[#D4AF37] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Services
            </a>
            <a
              href="#sanctuary"
              className="hover:text-[#D4AF37] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Photos
            </a>
            <a
              href="#reviews"
              className="hover:text-[#D4AF37] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Reviews
            </a>
            <a
              href="#visit"
              className="hover:text-[#D4AF37] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Visit
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => openBooking()}
              className="px-4 py-2 text-xs font-semibold bg-[#D4AF37] text-[#0A0A09] hover:bg-[#E3C152] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
            >
              {bookings.length > 0 ? `Book Session (${bookings.length})` : 'Book Session'}
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Proposition Split */}
        <section className="max-w-[1200px] mx-auto px-6 pt-10 pb-14 lg:pt-14 lg:pb-18">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between gap-8 py-1">
              <div className="space-y-5">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#D4AF37]">
                  <span>Health Spa</span>
                  <span aria-hidden="true" className="text-[#6E675A]">·</span>
                  <span>Open 24 Hours</span>
                  <span aria-hidden="true" className="text-[#6E675A]">·</span>
                  <span className="text-[#B6AD9C]">Mundwa – Kharadi Rd, Pune</span>
                </div>

                <h1
                  className="font-display font-medium text-[#F4EFE6] tracking-tight leading-[1.06] text-balance"
                  style={{fontSize: 'clamp(2.25rem, 4vw, 3.75rem)'}}
                >
                  Restorative massages and spa rituals, open around the clock.
                </h1>

                <p className="text-base text-[#B6AD9C] leading-relaxed max-w-xl">
                  Experienced female therapists offering Swedish aroma massage, Traditional
                  Thai stretching, royal foot reflexology, deep tissue bodywork, and
                  hydrotherapy plunge suites at Shop No.8 on Pune Nagar Road.
                </p>
              </div>

              <div className="space-y-5">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => openBooking()}
                    className="px-6 py-3 text-sm font-semibold bg-[#D4AF37] text-[#0A0A09] hover:bg-[#E3C152] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
                  >
                    Reserve a Suite
                  </button>
                  <a
                    href={SPA_INFO.phoneHref}
                    onClick={() => trackSpaEvent('phone_call_click', {source: 'hero'})}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium bg-[#131210] border border-[#2B261D] text-[#F4EFE6] hover:border-[#D4AF37] transition-colors whitespace-nowrap shrink-0 tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                    <span>Call {SPA_INFO.phoneDisplay}</span>
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-5 pt-1 text-xs text-[#B6AD9C]">
                  <a
                    href={SPA_INFO.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackSpaEvent('directions_click', {source: 'hero'})}
                    className="inline-flex items-center gap-1.5 hover:text-[#D4AF37] transition-colors whitespace-nowrap shrink-0"
                  >
                    <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
                    <span>Directions</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleToggleSave}
                    aria-pressed={isSavedPlace}
                    className="inline-flex items-center gap-1.5 hover:text-[#D4AF37] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Bookmark
                      className={`w-3.5 h-3.5 ${isSavedPlace ? 'fill-[#D4AF37] text-[#D4AF37]' : 'text-[#D4AF37]'}`}
                      aria-hidden="true"
                    />
                    <span>{isSavedPlace ? 'Saved' : 'Save'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleShare}
                    className="inline-flex items-center gap-1.5 hover:text-[#D4AF37] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Share2 className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
                    <span>{shareFeedback ?? 'Share'}</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[300px] lg:min-h-[440px] border border-[#2B261D] bg-[#131210] overflow-hidden">
                <SpaImage
                  src={SPA_INFO.heroImage}
                  alt="Female spa therapist performing a serene therapeutic back and shoulder massage on a male guest in candlelight"
                  fallbackTitle="Bliss Spa Pune Sanctuary"
                  fallbackSubtitle="Shop No.8, Pune Nagar Rd, Mundwa - Kharadi Rd"
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A09]/45 via-transparent to-transparent"
                />
              </div>
            </div>
          </div>

          {/* Full-width 4-column essential strip below hero split */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#2B261D] bg-[#131210] divide-y sm:divide-y-0 sm:divide-x divide-[#2B261D]">
            <div className="p-5">
              <p className="text-xs text-[#D4AF37] mb-1">Hours</p>
              <p className="text-base font-semibold text-[#F4EFE6]">Open 24 Hours</p>
              <p className="text-xs text-[#B6AD9C] mt-1">Monday through Sunday</p>
            </div>
            <div className="p-5">
              <p className="text-xs text-[#D4AF37] mb-1">Direct Desk</p>
              <a
                href={SPA_INFO.phoneHref}
                className="text-base font-semibold text-[#F4EFE6] hover:text-[#D4AF37] tabular-nums"
              >
                {SPA_INFO.phoneDisplay}
              </a>
              <p className="text-xs text-[#B6AD9C] mt-1">Walk-ins &amp; advance suites</p>
            </div>
            <div className="p-5">
              <p className="text-xs text-[#D4AF37] mb-1">Location</p>
              <p className="text-base font-semibold text-[#F4EFE6]">Shop No.8, Pune Nagar Rd</p>
              <p className="text-xs text-[#B6AD9C] mt-1">Mundwa – Kharadi Rd, 411014</p>
            </div>
            <div className="p-5">
              <p className="text-xs text-[#D4AF37] mb-1">Daily Flow</p>
              <p className="text-base font-semibold text-[#F4EFE6] tabular-nums">
                1 PM Peak Window
              </p>
              <p className="text-xs text-[#B6AD9C] mt-1">Quietest after midnight</p>
            </div>
          </div>
        </section>

        {/* Section 2: Full Services Menu (No pricing displayed) */}
        <section
          id="treatments"
          className="border-t border-[#2B261D] bg-[#131210] py-16 lg:py-20"
        >
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#2B261D]">
              <div>
                <p className="text-xs text-[#D4AF37] mb-2">Complete Spa Services</p>
                <h2 className="font-display text-3xl md:text-4xl font-medium text-[#F4EFE6] text-balance">
                  Massages, Thai Bodywork &amp; Signature Rituals
                </h2>
              </div>

              <div
                role="tablist"
                aria-label="Filter treatments by category"
                className="flex flex-wrap items-center gap-1 p-1 bg-[#0A0A09] border border-[#2B261D] self-start lg:self-auto"
              >
                {CATEGORIES.map((category) => {
                  const active = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D4AF37] ${
                        active
                          ? 'bg-[#D4AF37] text-[#0A0A09]'
                          : 'text-[#B6AD9C] hover:text-[#F4EFE6]'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTreatments.map((treatment) => {
                const activeDuration =
                  selectedDurations[treatment.id] ?? treatment.durations[0];

                return (
                  <article
                    key={treatment.id}
                    className="flex flex-col border border-[#2B261D] bg-[#0A0A09] transition-transform duration-150 hover:-translate-y-0.5 hover:border-[#6A5934]"
                  >
                    <div className="aspect-[4/3] w-full bg-[#1B1916] border-b border-[#2B261D] overflow-hidden">
                      <SpaImage
                        src={treatment.image}
                        alt={treatment.imageAlt}
                        fallbackTitle={treatment.name}
                        fallbackSubtitle={treatment.shortSummary}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="flex-1 p-6 flex flex-col justify-between gap-6">
                      <div className="space-y-3">
                        <div className="flex items-center gap-2 text-xs text-[#D4AF37]">
                          <span className="tabular-nums">{treatment.indexLabel}</span>
                          <span aria-hidden="true" className="text-[#6E675A]">·</span>
                          <span className="text-[#B6AD9C]">{treatment.category}</span>
                        </div>
                        <h3 className="font-display text-2xl font-medium text-[#F4EFE6] leading-snug">
                          {treatment.name}
                        </h3>
                        <p className="text-sm text-[#B6AD9C] leading-relaxed">
                          {treatment.description}
                        </p>
                      </div>

                      <div className="space-y-4 pt-4 border-t border-[#2B261D]">
                        <div className="flex items-center justify-between gap-3">
                          <span className="text-xs text-[#B6AD9C]">Duration</span>
                          <div className="flex items-center gap-1.5">
                            {treatment.durations.map((dur) => {
                              const isChosen = dur === activeDuration;
                              return (
                                <button
                                  key={dur}
                                  type="button"
                                  onClick={() =>
                                    setSelectedDurations((prev) => ({
                                      ...prev,
                                      [treatment.id]: dur,
                                    }))
                                  }
                                  className={`px-2.5 py-1 text-xs font-medium tabular-nums border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                                    isChosen
                                      ? 'bg-[#D4AF37] border-[#D4AF37] text-[#0A0A09]'
                                      : 'bg-[#131210] border-[#2B261D] text-[#B6AD9C] hover:text-[#F4EFE6]'
                                  }`}
                                >
                                  {dur}m
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div className="flex items-center justify-between gap-4">
                          <span className="text-xs text-[#B6AD9C] truncate">
                            {treatment.highlightNote}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              openBooking(treatment.id, activeDuration)
                            }
                            className="px-4 py-2 text-xs font-semibold bg-[#D4AF37] text-[#0A0A09] hover:bg-[#E3C152] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
                          >
                            Reserve
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 3: Sanctuary Photos & Popular Times */}
        <section
          id="sanctuary"
          className="border-t border-[#2B261D] bg-[#0A0A09] py-16 lg:py-20"
        >
          <div className="max-w-[1200px] mx-auto px-6 space-y-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-xs text-[#D4AF37] mb-2">Photos &amp; Atmosphere</p>
                <h2 className="font-display text-3xl md:text-4xl font-medium text-[#F4EFE6] text-balance">
                  Inside the Mundwa–Kharadi Sanctuary
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setShowAllGallery((prev) => !prev)}
                className="text-xs font-medium text-[#D4AF37] hover:text-[#E3C152] underline underline-offset-4 whitespace-nowrap shrink-0 self-start sm:self-auto cursor-pointer"
              >
                {showAllGallery
                  ? 'Show highlight photos'
                  : `View all ${GALLERY_PHOTOS.length} photos`}
              </button>
            </div>

            {/* Editorial Photo Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {displayedPhotos.map((photo, index) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  className="group text-left bg-[#131210] border border-[#2B261D] hover:border-[#6A5934] overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
                >
                  <div className="aspect-[4/3] w-full bg-[#1B1916] overflow-hidden">
                    <SpaImage
                      src={photo.src}
                      alt={photo.alt}
                      fallbackTitle={photo.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-sm font-medium text-[#F4EFE6]">{photo.title}</p>
                    <p className="text-xs text-[#B6AD9C] mt-1 line-clamp-2">
                      {photo.caption}
                    </p>
                  </div>
                </button>
              ))}
            </div>

            {/* Popular Times Planning Widget */}
            <PopularTimesChart
              onSelectTimeWindow={(hourLabel) => openBooking(undefined, undefined, hourLabel)}
            />
          </div>
        </section>

        {/* Section 4: Guest Reviews & Rate on Google */}
        <section
          id="reviews"
          className="border-t border-[#2B261D] bg-[#131210] py-16 lg:py-20"
        >
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#2B261D]">
              <div>
                <p className="text-xs text-[#D4AF37] mb-2">
                  Guest Impressions · {averageRating} / 5.0 ({reviews.length} reviews)
                </p>
                <h2 className="font-display text-3xl md:text-4xl font-medium text-[#F4EFE6] text-balance">
                  Notes from Pune Regulars
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setReviewFormOpen((prev) => !prev)}
                  className="px-4 py-2.5 text-xs font-medium border border-[#2B261D] bg-[#0A0A09] text-[#F4EFE6] hover:border-[#D4AF37] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {reviewFormOpen ? 'Close Review Form' : 'Write a Guest Note'}
                </button>
                <a
                  href={SPA_INFO.googleReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 text-xs font-semibold bg-[#D4AF37] text-[#0A0A09] hover:bg-[#E3C152] transition-colors whitespace-nowrap shrink-0"
                >
                  Rate and review on Google
                </a>
              </div>
            </div>

            {reviewNotice && (
              <p
                role="status"
                className="mt-6 text-sm text-[#F4EFE6] bg-[#1B1916] border border-[#D4AF37] px-4 py-3"
              >
                {reviewNotice}
              </p>
            )}

            {reviewFormOpen && (
              <form
                onSubmit={handleReviewSubmit}
                className="mt-8 bg-[#0A0A09] border border-[#2B261D] p-6 space-y-4"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label
                      htmlFor="review-author"
                      className="block text-xs font-medium text-[#F4EFE6] mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="review-author"
                      type="text"
                      value={reviewAuthor}
                      onChange={(e) => setReviewAuthor(e.target.value)}
                      placeholder="e.g. Kabir Sharma"
                      required
                      className="w-full bg-[#131210] border border-[#2B261D] px-3.5 py-2 text-sm text-[#F4EFE6] placeholder:text-[#6E675A] focus-visible:outline-2 focus-visible:outline-[#D4AF37]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="review-neighborhood"
                      className="block text-xs font-medium text-[#F4EFE6] mb-1.5"
                    >
                      Area (Optional)
                    </label>
                    <input
                      id="review-neighborhood"
                      type="text"
                      value={reviewNeighborhood}
                      onChange={(e) => setReviewNeighborhood(e.target.value)}
                      placeholder="e.g. Kharadi / Magarpatta"
                      className="w-full bg-[#131210] border border-[#2B261D] px-3.5 py-2 text-sm text-[#F4EFE6] placeholder:text-[#6E675A] focus-visible:outline-2 focus-visible:outline-[#D4AF37]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="review-treatment"
                      className="block text-xs font-medium text-[#F4EFE6] mb-1.5"
                    >
                      Treatment Experienced
                    </label>
                    <select
                      id="review-treatment"
                      value={reviewTreatment}
                      onChange={(e) => setReviewTreatment(e.target.value)}
                      className="w-full bg-[#131210] border border-[#2B261D] px-3.5 py-2 text-sm text-[#F4EFE6] focus-visible:outline-2 focus-visible:outline-[#D4AF37]"
                    >
                      {TREATMENTS.map((t) => (
                        <option key={t.id} value={t.name}>
                          {t.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-medium text-[#F4EFE6] mb-1.5">
                    Rating
                  </span>
                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((starValue) => (
                      <button
                        key={starValue}
                        type="button"
                        onClick={() => setReviewRating(starValue)}
                        aria-label={`${starValue} stars`}
                        className="p-1.5 bg-[#131210] border border-[#2B261D] cursor-pointer"
                      >
                        <Star
                          className={`w-4 h-4 ${
                            starValue <= reviewRating
                              ? 'fill-[#D4AF37] text-[#D4AF37]'
                              : 'text-[#3B3426]'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="review-comment"
                    className="block text-xs font-medium text-[#F4EFE6] mb-1.5"
                  >
                    Experience Note
                  </label>
                  <textarea
                    id="review-comment"
                    rows={3}
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    placeholder="Share how your therapist, pressure, or late-night visit went..."
                    required
                    className="w-full bg-[#131210] border border-[#2B261D] px-3.5 py-2.5 text-sm text-[#F4EFE6] placeholder:text-[#6E675A] focus-visible:outline-2 focus-visible:outline-[#D4AF37]"
                  />
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="px-5 py-2.5 text-xs font-semibold bg-[#D4AF37] text-[#0A0A09] hover:bg-[#E3C152] transition-colors cursor-pointer"
                  >
                    Publish Note
                  </button>
                </div>
              </form>
            )}

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
              {reviews.map((rev) => (
                <article
                  key={rev.id}
                  className="bg-[#0A0A09] border border-[#2B261D] p-6 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs text-[#B6AD9C]">
                      <span>{rev.treatment}</span>
                      <span className="tabular-nums font-semibold text-[#D4AF37]">
                        {rev.rating}.0 / 5
                      </span>
                    </div>
                    <p className="text-sm text-[#F4EFE6] leading-relaxed">
                      &ldquo;{rev.comment}&rdquo;
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#2B261D] text-xs">
                    <p className="font-semibold text-[#F4EFE6]">{rev.author}</p>
                    <p className="text-[#B6AD9C] mt-0.5">
                      {rev.neighborhood} · {rev.visitWindow}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Section 5: Location, Map & Directions */}
        <section
          id="visit"
          className="border-t border-[#2B261D] bg-[#0A0A09] py-16 lg:py-20"
        >
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <p className="text-xs text-[#D4AF37] mb-2">Visit &amp; Directions</p>
                  <h2 className="font-display text-3xl md:text-4xl font-medium text-[#F4EFE6] text-balance">
                    Find Us on Mundwa–Kharadi Road
                  </h2>
                </div>

                <dl className="border-t border-[#2B261D] divide-y divide-[#2B261D] text-sm">
                  <div className="py-4">
                    <dt className="text-xs text-[#D4AF37] mb-1">Address</dt>
                    <dd className="text-[#F4EFE6] font-medium leading-relaxed">
                      {SPA_INFO.addressLine1}
                      <br />
                      {SPA_INFO.addressLine2}
                    </dd>
                  </div>
                  <div className="py-4">
                    <dt className="text-xs text-[#D4AF37] mb-1">Hours</dt>
                    <dd className="text-[#F4EFE6] font-medium">
                      Open 24 hours · Walk-ins welcome day &amp; night
                    </dd>
                  </div>
                  <div className="py-4">
                    <dt className="text-xs text-[#D4AF37] mb-1">Telephone</dt>
                    <dd>
                      <a
                        href={SPA_INFO.phoneHref}
                        onClick={() => trackSpaEvent('phone_call_click', {source: 'visit_section'})}
                        className="text-[#D4AF37] font-semibold hover:underline underline-offset-4 tabular-nums"
                      >
                        {SPA_INFO.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </dl>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={SPA_INFO.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackSpaEvent('directions_click', {source: 'visit_section'})}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold bg-[#D4AF37] text-[#0A0A09] hover:bg-[#E3C152] transition-colors whitespace-nowrap shrink-0"
                  >
                    <MapPin className="w-4 h-4" aria-hidden="true" />
                    <span>Get Directions</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => openBooking()}
                    className="px-5 py-3 text-sm font-medium bg-[#131210] border border-[#2B261D] text-[#F4EFE6] hover:border-[#D4AF37] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Book 24h Session
                  </button>
                </div>
              </div>

              <div className="lg:col-span-7">
                <VicinityMap />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-[#2B261D] bg-[#131210] py-10">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6 text-xs text-[#B6AD9C]">
          <div className="space-y-1">
            <p className="font-display text-lg font-semibold text-[#D4AF37]">
              Bliss Spa Pune
            </p>
            <p>{SPA_INFO.fullAddress}</p>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <a href="#treatments" className="hover:text-[#D4AF37]">
              Services
            </a>
            <a href="#sanctuary" className="hover:text-[#D4AF37]">
              Popular Times
            </a>
            <a href="#reviews" className="hover:text-[#D4AF37]">
              Reviews
            </a>
            <a href={SPA_INFO.phoneHref} className="hover:text-[#D4AF37] tabular-nums">
              {SPA_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      </footer>

      {/* Interactive Booking Drawer */}
      <BookingDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        initialTreatmentId={drawerTreatmentId}
        initialDuration={drawerDuration}
        initialTimeSlot={drawerTimeSlot}
        bookings={bookings}
        onCreateBooking={handleCreateBooking}
        onCancelBooking={handleCancelBooking}
      />

      {/* Photo Lightbox Modal */}
      {lightboxIndex !== null && GALLERY_PHOTOS[lightboxIndex] && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={GALLERY_PHOTOS[lightboxIndex].title}
        >
          <div
            className="fixed inset-0"
            onClick={() => setLightboxIndex(null)}
            aria-hidden="true"
          />
          <div className="relative z-10 w-full max-w-4xl bg-[#131210] border border-[#2B261D] overflow-hidden">
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-[#2B261D]">
              <p className="text-sm font-medium text-[#D4AF37]">
                {GALLERY_PHOTOS[lightboxIndex].title}
              </p>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close photo view"
                className="w-9 h-9 flex items-center justify-center text-[#B6AD9C] hover:text-[#F4EFE6] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="aspect-[16/10] bg-[#0A0A09]">
              <SpaImage
                src={GALLERY_PHOTOS[lightboxIndex].src}
                alt={GALLERY_PHOTOS[lightboxIndex].alt}
                fallbackTitle={GALLERY_PHOTOS[lightboxIndex].title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="px-5 py-4 flex items-center justify-between gap-4 border-t border-[#2B261D]">
              <p className="text-xs sm:text-sm text-[#B6AD9C]">
                {GALLERY_PHOTOS[lightboxIndex].caption}
              </p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  aria-label="Previous photo"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + GALLERY_PHOTOS.length) %
                        GALLERY_PHOTOS.length,
                    )
                  }
                  className="w-9 h-9 flex items-center justify-center border border-[#2B261D] text-[#F4EFE6] hover:border-[#D4AF37] cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next photo"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex + 1) % GALLERY_PHOTOS.length)
                  }
                  className="w-9 h-9 flex items-center justify-center border border-[#2B261D] text-[#F4EFE6] hover:border-[#D4AF37] cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
