export type TreatmentCategory =
  | 'Body Massage'
  | 'Thai & Foot'
  | 'Ayurvedic & Scrub'
  | 'Couples & 24h';

export interface Treatment {
  id: string;
  indexLabel: string;
  name: string;
  category: TreatmentCategory;
  shortSummary: string;
  description: string;
  image: string;
  imageAlt: string;
  durations: number[];
  highlightNote: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
  caption: string;
  alt: string;
}

export interface GuestReview {
  id: string;
  author: string;
  neighborhood: string;
  treatment: string;
  rating: number;
  visitWindow: string;
  comment: string;
}

export type DayKey = 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun';

export interface HourlyPopularity {
  hourLabel: string;
  shortLabel: string;
  level: number;
  note?: string;
}

export const SPA_INFO = {
  name: 'Bliss Spa Pune',
  category: 'Health Spa',
  hours: 'Open 24 hours',
  addressLine1: 'Shop No.8, Pune Nagar Rd',
  addressLine2: 'Mundwa - Kharadi Rd, Pune, Maharashtra 411014',
  fullAddress: 'Shop No.8, Pune Nagar Rd, Mundwa - Kharadi Rd, Pune, Maharashtra 411014',
  phoneDisplay: '076177 59949',
  phoneHref: 'tel:+917617759949',
  directionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Bliss+Spa+Pune+Shop+No.8+Pune+Nagar+Rd+Mundwa+Kharadi+Rd+Pune+411014',
  googleReviewUrl:
    'https://www.google.com/maps/search/?api=1&query=Bliss+Spa+Pune+Mundwa+Kharadi+Rd+Pune',
  heroImage: '/src/assets/images/service_female_therapist_male_massage_1797018683518.jpg',
};

export const TREATMENTS: Treatment[] = [
  {
    id: 'swedish-aroma',
    indexLabel: '01',
    name: 'Swedish Aroma Full-Body Massage',
    category: 'Body Massage',
    shortSummary: 'Gentle flowing oil strokes by skilled female therapists for total calm',
    description:
      'Long, gliding effleurage strokes with warm cedarwood and sweet almond oil to ease upper-back tension, improve circulation, and invite deep rest.',
    image: '/src/assets/images/service_female_therapist_male_massage_1797018683518.jpg',
    imageAlt: 'Female spa therapist performing a serene therapeutic back and shoulder massage on a male guest in candlelight',
    durations: [60, 90, 120],
    highlightNote: 'Warm steam shower · Choice of botanical oil',
  },
  {
    id: 'thai-massage',
    indexLabel: '02',
    name: 'Traditional Thai Massage',
    category: 'Thai & Foot',
    shortSummary: 'Dry acupressure and assisted yogic stretching on a woven Thai mat',
    description:
      'Oil-free rhythmic palm compression and guided passive stretching along sen energy lines to unlock tight hips, hamstrings, and stiff shoulders.',
    image: '/src/assets/images/service_thai_massage_1797018484976.jpg',
    imageAlt: 'Therapist performing Traditional Thai massage shoulder stretch on woven mat in warm golden suite lighting',
    durations: [60, 90, 120],
    highlightNote: 'Cotton spa attire provided · No oil required',
  },
  {
    id: 'foot-reflexology',
    indexLabel: '03',
    name: 'Royal Foot Massage & Brass Soak',
    category: 'Thai & Foot',
    shortSummary: 'Warm rose-petal brass foot bath followed by plantar reflexology',
    description:
      'Relieves heavy calves, swollen ankles, and travel fatigue through a warm floral soak, Kansa wand smoothing, and calibrated sole pressure points.',
    image: '/src/assets/images/service_foot_massage_1797018486664.jpg',
    imageAlt: 'Therapist hands massaging relaxed feet beside a hammered brass rose-petal soak basin',
    durations: [45, 60, 90],
    highlightNote: 'Warm brass foot soak · Herbal calf balm',
  },
  {
    id: 'deep-tissue-release',
    indexLabel: '04',
    name: 'Deep Tissue Back & Neck Release',
    category: 'Body Massage',
    shortSummary: 'Targeted myofascial pressure for shoulder knots and lumbar fatigue',
    description:
      'Slow, focused forearm and thumb work tailored to your pressure preference, crafted for Kharadi desk schedules and post-gym muscle recovery.',
    image: '/src/assets/images/service_deep_tissue_1797018488090.jpg',
    imageAlt: 'Female therapist delivering focused deep tissue neck and shoulder massage in dark stone spa room',
    durations: [60, 90],
    highlightNote: 'Custom pressure calibration · Warm towel finish',
  },
  {
    id: 'balinese-aroma',
    indexLabel: '05',
    name: 'Balinese Therapeutic Oil Massage',
    category: 'Body Massage',
    shortSummary: 'Acupressure, skin rolling, and warm botanical oil flow',
    description:
      'Combines gentle stretching with medium-to-deep aromatic strokes using lavender and sandalwood blends to dissolve lingering body fatigue.',
    image: '/src/assets/images/service_girl_massage_1797018487032.jpg',
    imageAlt: 'Female spa therapist applying rhythmic Balinese aroma oil massage in candlelit suite',
    durations: [60, 90],
    highlightNote: 'Available 24/7 · En-suite steam access',
  },
  {
    id: 'ayurvedic-abhyanga',
    indexLabel: '06',
    name: 'Ayurvedic Warm Oil Abhyanga',
    category: 'Ayurvedic & Scrub',
    shortSummary: 'Warm herbal sesame and lemongrass infusion for deep joint mobility',
    description:
      'Traditional rhythmic full-body pouring of warm herb-infused sesame oil to nourish skin, lubricate stiff joints, and restore calm vitality.',
    image: '/src/assets/images/treatment_ayurvedic_abhyanga_1797018247420.jpg',
    imageAlt: 'Hammered brass bowl with golden herbal sesame oil, eucalyptus, and lemongrass',
    durations: [60, 90],
    highlightNote: 'Herbal tea service · Warm steam chamber',
  },
  {
    id: 'basalt-hot-stone',
    indexLabel: '07',
    name: 'Volcanic Basalt Hot Stone',
    category: 'Body Massage',
    shortSummary: 'Heated smooth river stones along spine and shoulder meridians',
    description:
      'Black volcanic basalt stones warmed to steady comfort melt deep muscular guarding without heavy manual pressure.',
    image: '/src/assets/images/treatment_hot_stone_1797018247172.jpg',
    imageAlt: 'Smooth dark volcanic basalt hot massage stones beside stoneware diffuser',
    durations: [75, 90],
    highlightNote: 'Thermal stone calibration · Deep relaxation',
  },
  {
    id: 'royal-body-polish',
    indexLabel: '08',
    name: 'Gold Turmeric Body Polish & Facial',
    category: 'Ayurvedic & Scrub',
    shortSummary: 'Sandalwood-turmeric exfoliation followed by soothing marma facial',
    description:
      'Gently buffs away dullness with fine walnut, turmeric, and sandalwood paste before a hydrating rosewater wrap and calming facial massage.',
    image: '/src/assets/images/service_body_polish_1797018488826.jpg',
    imageAlt: 'Hammered brass bowls with golden sandalwood-turmeric body scrub and warm oil in candlelight',
    durations: [60, 90],
    highlightNote: 'Full body scrub + facial · Private shower suite',
  },
  {
    id: 'hydrotherapy-plunge',
    indexLabel: '09',
    name: 'Thermal Hydrotherapy & Bodywork',
    category: 'Couples & 24h',
    shortSummary: 'Warm stone plunge soak paired with full-body relaxation massage',
    description:
      'Begin with a tranquil candlelit plunge soak in warm mineral water before stepping into your private suite for an unhurried aroma oil massage.',
    image: '/src/assets/images/spa_guest_hydrotherapy_bikini_1797018917381.jpg',
    imageAlt: 'Woman wearing black and gold swimwear relaxing at the edge of a warm steaming black-stone spa plunge pool',
    durations: [90, 120],
    highlightNote: 'Private plunge access · Robe & towels included',
  },
  {
    id: 'couple-gold-suite',
    indexLabel: '10',
    name: "Couple's Gold Sanctuary Suite",
    category: 'Couples & 24h',
    shortSummary: 'Synchronized side-by-side massage with private sunken soaking bath',
    description:
      'Two therapists perform coordinated aroma or Thai-inspired bodywork in our candlelit double suite, followed by a warm floral soak for two.',
    image: '/src/assets/images/service_couple_suite_1797018487247.jpg',
    imageAlt: 'Candlelit dark stone couple spa suite with dual massage beds and sunken black stone bath',
    durations: [90, 120],
    highlightNote: 'Private double suite · Sunken floral bath',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'therapist-male-massage',
    src: '/src/assets/images/service_female_therapist_male_massage_1797018683518.jpg',
    title: 'Therapeutic Back & Shoulder Suite',
    caption: 'Skilled female therapists performing calming back and shoulder bodywork in warm candlelight.',
    alt: 'Female spa therapist massaging a male guest shoulders and back in dark slate suite',
  },
  {
    id: 'hydrotherapy-plunge',
    src: '/src/assets/images/spa_guest_hydrotherapy_bikini_1797018917381.jpg',
    title: 'Black-Stone Hydrotherapy Plunge',
    caption: 'Quiet steaming mineral plunge pool lit by glowing brass candle lanterns.',
    alt: 'Woman in black and gold swimwear relaxing beside a steaming black-stone spa plunge pool',
  },
  {
    id: 'thermal-relaxation-lounge',
    src: '/src/assets/images/spa_guest_sauna_lounge_bikini_1797018916982.jpg',
    title: 'Thermal Lounge & Daybeds',
    caption: 'Calm dark-stone daybed lounge for unhurried rest between steam and plunge sessions.',
    alt: 'Woman in black swimwear resting on a cushioned stone daybed in a candlelit spa lounge',
  },
  {
    id: 'thai-suite',
    src: '/src/assets/images/service_thai_massage_1797018484976.jpg',
    title: 'Traditional Thai Mat Room',
    caption: 'Dedicated teak and stone suite equipped for authentic oil-free Thai stretching.',
    alt: 'Therapist guiding Traditional Thai massage stretch on woven mat',
  },
  {
    id: 'foot-soak',
    src: '/src/assets/images/service_foot_massage_1797018486664.jpg',
    title: 'Brass Foot Soak & Reflexology',
    caption: 'Warm floral brass basin ritual and targeted foot and lower-leg massage.',
    alt: 'Luxury foot massage beside hammered brass rose-petal soak bowl',
  },
  {
    id: 'girl-massage',
    src: '/src/assets/images/service_girl_massage_1797018487032.jpg',
    title: 'Candlelit Aroma Therapy',
    caption: 'Unhurried Swedish and Balinese aroma oil sessions available around the clock.',
    alt: 'Female therapist performing soothing aroma oil massage in golden candlelight',
  },
  {
    id: 'couple-sanctuary',
    src: '/src/assets/images/service_couple_suite_1797018487247.jpg',
    title: "Couple's Black Stone Suite",
    caption: 'Dual massage beds and sunken stone soaking bath lit with warm brass lanterns.',
    alt: 'Dark stone luxury couple spa suite with dual beds and floral bath',
  },
  {
    id: 'deep-tissue',
    src: '/src/assets/images/service_deep_tissue_1797018488090.jpg',
    title: 'Focused Deep Tissue Suite',
    caption: 'Targeted neck, trapezius, and lower-back release in sound-insulated rooms.',
    alt: 'Therapist applying deep tissue upper back bodywork in dark stone room',
  },
  {
    id: 'body-polish',
    src: '/src/assets/images/service_body_polish_1797018488826.jpg',
    title: 'Golden Turmeric & Sandalwood Polish',
    caption: 'Freshly prepared herbal exfoliation blends and warm botanical oils.',
    alt: 'Hammered brass bowls with golden sandalwood turmeric scrub in candlelight',
  },
];

export const POPULAR_TIMES: Record<DayKey, HourlyPopularity[]> = {
  Mon: [
    {hourLabel: '12 AM', shortLabel: '12a', level: 22, note: 'Quiet late-night availability'},
    {hourLabel: '4 AM', shortLabel: '4a', level: 12, note: 'Immediate walk-in suites'},
    {hourLabel: '8 AM', shortLabel: '8a', level: 34},
    {hourLabel: '10 AM', shortLabel: '10a', level: 55},
    {hourLabel: '12 PM', shortLabel: '12p', level: 78},
    {hourLabel: '1 PM', shortLabel: '1p', level: 92, note: 'Usually as busy as it gets'},
    {hourLabel: '3 PM', shortLabel: '3p', level: 70},
    {hourLabel: '6 PM', shortLabel: '6p', level: 82},
    {hourLabel: '9 PM', shortLabel: '9p', level: 58},
  ],
  Tue: [
    {hourLabel: '12 AM', shortLabel: '12a', level: 18, note: 'Quiet late-night availability'},
    {hourLabel: '4 AM', shortLabel: '4a', level: 10, note: 'Immediate walk-in suites'},
    {hourLabel: '8 AM', shortLabel: '8a', level: 30},
    {hourLabel: '10 AM', shortLabel: '10a', level: 48},
    {hourLabel: '12 PM', shortLabel: '12p', level: 74},
    {hourLabel: '1 PM', shortLabel: '1p', level: 88, note: 'Usually as busy as it gets'},
    {hourLabel: '3 PM', shortLabel: '3p', level: 65},
    {hourLabel: '6 PM', shortLabel: '6p', level: 76},
    {hourLabel: '9 PM', shortLabel: '9p', level: 52},
  ],
  Wed: [
    {hourLabel: '12 AM', shortLabel: '12a', level: 20, note: 'Quiet late-night availability'},
    {hourLabel: '4 AM', shortLabel: '4a', level: 14, note: 'Immediate walk-in suites'},
    {hourLabel: '8 AM', shortLabel: '8a', level: 36},
    {hourLabel: '10 AM', shortLabel: '10a', level: 54},
    {hourLabel: '12 PM', shortLabel: '12p', level: 80},
    {hourLabel: '1 PM', shortLabel: '1p', level: 94, note: 'Usually as busy as it gets'},
    {hourLabel: '3 PM', shortLabel: '3p', level: 72},
    {hourLabel: '6 PM', shortLabel: '6p', level: 80},
    {hourLabel: '9 PM', shortLabel: '9p', level: 55},
  ],
  Thu: [
    {hourLabel: '12 AM', shortLabel: '12a', level: 24, note: 'Quiet late-night availability'},
    {hourLabel: '4 AM', shortLabel: '4a', level: 15, note: 'Immediate walk-in suites'},
    {hourLabel: '8 AM', shortLabel: '8a', level: 38},
    {hourLabel: '10 AM', shortLabel: '10a', level: 60},
    {hourLabel: '12 PM', shortLabel: '12p', level: 84},
    {hourLabel: '1 PM', shortLabel: '1p', level: 96, note: 'Usually as busy as it gets'},
    {hourLabel: '3 PM', shortLabel: '3p', level: 74},
    {hourLabel: '6 PM', shortLabel: '6p', level: 84},
    {hourLabel: '9 PM', shortLabel: '9p', level: 62},
  ],
  Fri: [
    {hourLabel: '12 AM', shortLabel: '12a', level: 28, note: 'Steady late-evening visits'},
    {hourLabel: '4 AM', shortLabel: '4a', level: 16, note: 'Immediate walk-in suites'},
    {hourLabel: '8 AM', shortLabel: '8a', level: 42},
    {hourLabel: '10 AM', shortLabel: '10a', level: 64},
    {hourLabel: '12 PM', shortLabel: '12p', level: 86},
    {hourLabel: '1 PM', shortLabel: '1p', level: 98, note: 'Usually as busy as it gets'},
    {hourLabel: '3 PM', shortLabel: '3p', level: 78},
    {hourLabel: '6 PM', shortLabel: '6p', level: 90},
    {hourLabel: '9 PM', shortLabel: '9p', level: 68},
  ],
  Sat: [
    {hourLabel: '12 AM', shortLabel: '12a', level: 32, note: 'Popular weekend night slot'},
    {hourLabel: '4 AM', shortLabel: '4a', level: 18, note: 'Quiet early morning calm'},
    {hourLabel: '8 AM', shortLabel: '8a', level: 50},
    {hourLabel: '10 AM', shortLabel: '10a', level: 74},
    {hourLabel: '12 PM', shortLabel: '12p', level: 92},
    {hourLabel: '1 PM', shortLabel: '1p', level: 100, note: 'Usually as busy as it gets'},
    {hourLabel: '3 PM', shortLabel: '3p', level: 88},
    {hourLabel: '6 PM', shortLabel: '6p', level: 86},
    {hourLabel: '9 PM', shortLabel: '9p', level: 64},
  ],
  Sun: [
    {hourLabel: '12 AM', shortLabel: '12a', level: 26, note: 'Quiet midnight recovery'},
    {hourLabel: '4 AM', shortLabel: '4a', level: 14, note: 'Immediate walk-in suites'},
    {hourLabel: '8 AM', shortLabel: '8a', level: 46},
    {hourLabel: '10 AM', shortLabel: '10a', level: 72},
    {hourLabel: '12 PM', shortLabel: '12p', level: 90},
    {hourLabel: '1 PM', shortLabel: '1p', level: 98, note: 'Usually as busy as it gets'},
    {hourLabel: '3 PM', shortLabel: '3p', level: 84},
    {hourLabel: '6 PM', shortLabel: '6p', level: 78},
    {hourLabel: '9 PM', shortLabel: '9p', level: 48},
  ],
};

export const INITIAL_REVIEWS: GuestReview[] = [
  {
    id: 'rev-1',
    author: 'Rohan Kulkarni',
    neighborhood: 'Kharadi EON',
    treatment: 'Deep Tissue Back & Neck Release',
    rating: 5,
    visitWindow: 'Late Evening Visit',
    comment:
      'Booked a 10:30 PM slot after finishing work near Kharadi. Spotless dark stone rooms, firm shoulder work exactly where needed, and zero rush.',
  },
  {
    id: 'rev-2',
    author: 'Meera Deshmukh',
    neighborhood: 'Viman Nagar',
    treatment: 'Traditional Thai Massage',
    rating: 5,
    visitWindow: 'Morning Visit · 9 AM',
    comment:
      'Came before the 1 PM rush for the 90-minute Thai stretch. The therapist checked pressure carefully and my lower back stiffness vanished.',
  },
  {
    id: 'rev-3',
    author: 'Siddharth Nair',
    neighborhood: 'Mundwa',
    treatment: 'Royal Foot Massage & Brass Soak',
    rating: 5,
    visitWindow: 'After Midnight · 1 AM',
    comment:
      'Knowing Bliss Spa on Mundwa-Kharadi Rd is truly open 24 hours is a blessing after late flights into Pune Airport. Warm brass foot bath was heavenly.',
  },
];
