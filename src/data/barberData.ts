import { Service, Barber, TimeSlot, DateOption, Product, Review, OpeningHour } from '../types';
import productOneImg from '../assets/images/stock_product_one_1798576334965.jpg';
import productTwoImg from '../assets/images/stock_product_two_1798576334574.jpg';
import productThreeImg from '../assets/images/stock_product_three_1798576335331.jpg';
import avatarPlaceholderImg from '../assets/images/stock_avatar_placeholder_1798576335411.jpg';

// Generic placeholder business details — replace with real information when launching
export const BRAND_INFO = {
  name: 'Sample Studio',
  shortName: 'Sample Studio',
  tagline: 'Est. 20XX • 123 Main Street',
  foundedYear: '20XX',
  reviewCount: '500+',
  reviewCountText: '500',
};

export const SERVICES: Service[] = [
  {
    id: 'signature-package',
    name: 'Signature Full Package',
    durationMinutes: 50,
    price: 50,
    description: 'Our complete flagship appointment covering full consultation, tailored session work, relaxing finish, and complimentary refreshments.',
    popular: true,
    category: 'combo',
    includes: ['Full Consultation', 'Primary Session', 'Relaxing Finish', 'Complimentary Beverage']
  },
  {
    id: 'standard-session',
    name: 'Standard Session & Finish',
    durationMinutes: 35,
    price: 30,
    description: 'Focused consultation, precision service work, and a clean everyday finish using our house essentials.',
    popular: true,
    category: 'standard',
    includes: ['Tailored Consultation', 'Core Service', 'Final Finish']
  },
  {
    id: 'express-refresh',
    name: 'Precision Refresh',
    durationMinutes: 40,
    price: 35,
    description: 'Detailed blend and crisp refinement work tailored to your preferred everyday look.',
    category: 'standard',
    includes: ['Detailed Blend', 'Precision Detailing', 'Clean Finish']
  },
  {
    id: 'care-treatment',
    name: 'Warm Towel Care Treatment',
    durationMinutes: 30,
    price: 20,
    description: 'Restorative shaping and steamed towel treatment finished with gentle conditioning balm.',
    popular: true,
    category: 'care',
    includes: ['Detailed Shaping', 'Steamed Towel Wrap', 'Conditioning Finish']
  },
  {
    id: 'student-option',
    name: 'Student Session',
    durationMinutes: 30,
    price: 22,
    description: 'Full consultation and standard session for students with valid ID. Available Monday through Friday.',
    category: 'standard',
    includes: ['Full Consultation', 'Standard Session', 'Valid Student ID Required']
  },
  {
    id: 'classic-ritual',
    name: 'Classic Full Reset',
    durationMinutes: 30,
    price: 25,
    description: 'Soothing pre-care treatment, dual warm towel wrap, detailed finish, and cooling post-care tonic.',
    category: 'care',
    includes: ['Pre-Care Prep', 'Double Warm Towels', 'Cooling Post-Care']
  },
  {
    id: 'junior-session',
    name: 'Junior Appointment (Under 12)',
    durationMinutes: 25,
    price: 18,
    description: 'Patient, friendly appointment tailored for younger guests, including a complimentary treat afterwards.',
    category: 'standard',
    includes: ['Friendly Service', 'Light Finish', 'Complimentary Treat']
  }
];

export const BARBERS: Barber[] = [
  {
    id: 'team-any',
    name: 'First Available Specialist',
    role: 'Studio Team',
    experience: 'All-Round Service',
    specialty: 'Fastest scheduling & next available slot',
    bio: 'Assigned to the next available specialist upon your arrival for minimal waiting time.',
    avatarUrl: avatarPlaceholderImg
  },
  {
    id: 'team-one',
    name: 'John Doe',
    role: 'Founder & Lead Specialist',
    experience: '20+ Years Experience',
    specialty: 'Classic craftsmanship & signature full sessions',
    bio: 'Placeholder bio for the founder and lead specialist of the studio.',
    avatarUrl: avatarPlaceholderImg
  },
  {
    id: 'team-two',
    name: 'Alex Smith',
    role: 'Senior Specialist',
    experience: '15+ Years Experience',
    specialty: 'Tailored detailing & warm towel care treatments',
    bio: 'Placeholder bio for the senior specialist focused on classic detailing.',
    avatarUrl: avatarPlaceholderImg
  },
  {
    id: 'team-three',
    name: 'Jordan Taylor',
    role: 'Style Specialist',
    experience: '10+ Years Experience',
    specialty: 'Modern finishes, precision work & consultations',
    bio: 'Placeholder bio for the specialist focusing on contemporary styles.',
    avatarUrl: avatarPlaceholderImg
  }
];

export const TIME_SLOTS: TimeSlot[] = [
  // Morning (08:00 AM – 12:00 PM)
  { time: '08:30', period: 'AM', category: 'morning', available: true },
  { time: '09:15', period: 'AM', category: 'morning', available: true },
  { time: '10:00', period: 'AM', category: 'morning', available: false },
  { time: '10:45', period: 'AM', category: 'morning', available: true },
  { time: '11:30', period: 'AM', category: 'morning', available: true },

  // Afternoon (12:00 PM – 04:00 PM)
  { time: '12:30', period: 'PM', category: 'afternoon', available: true },
  { time: '01:15', period: 'PM', category: 'afternoon', available: true },
  { time: '02:00', period: 'PM', category: 'afternoon', available: false },
  { time: '03:00', period: 'PM', category: 'afternoon', available: true },
  { time: '03:45', period: 'PM', category: 'afternoon', available: true },

  // Evening (04:00 PM – 07:00 PM)
  { time: '04:30', period: 'PM', category: 'evening', available: true },
  { time: '05:15', period: 'PM', category: 'evening', available: true },
  { time: '05:45', period: 'PM', category: 'evening', available: true },
  { time: '06:15', period: 'PM', category: 'evening', available: true },
  { time: '06:40', period: 'PM', category: 'evening', available: false },
];

export const DATE_OPTIONS: DateOption[] = [
  { id: 'date-today', label: 'Today', dateFormatted: 'Thursday, 23 July 2026', isToday: true },
  { id: 'date-tomorrow', label: 'Tomorrow', dateFormatted: 'Friday, 24 July 2026' },
  { id: 'date-sat', label: 'Sat 25 Jul', dateFormatted: 'Saturday, 25 July 2026' },
  { id: 'date-sun', label: 'Sun 26 Jul', dateFormatted: 'Sunday, 26 July 2026' },
  { id: 'date-mon', label: 'Mon 27 Jul', dateFormatted: 'Monday, 27 July 2026' },
  { id: 'date-tue', label: 'Tue 28 Jul', dateFormatted: 'Tuesday, 28 July 2026' },
  { id: 'date-wed', label: 'Wed 29 Jul', dateFormatted: 'Wednesday, 29 July 2026' },
];

export const OPENING_HOURS: OpeningHour[] = [
  { day: 'Monday', hours: '8:00 AM – 7:00 PM', isToday: false },
  { day: 'Tuesday', hours: '8:00 AM – 7:00 PM', isToday: false },
  { day: 'Wednesday', hours: '8:00 AM – 7:00 PM', isToday: false },
  { day: 'Thursday', hours: '8:00 AM – 7:00 PM', isToday: true, note: 'Open Today' },
  { day: 'Friday', hours: '8:00 AM – 1:15 PM & 2:00 PM – 7:00 PM', note: 'Midday Break 1:15–2:00 PM' },
  { day: 'Saturday', hours: '8:00 AM – 7:00 PM' },
  { day: 'Sunday', hours: '10:00 AM – 6:00 PM' },
];

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    author: 'Jane Doe',
    rating: 5,
    relativeTime: '2 days ago',
    text: 'Sample testimonial highlighting consistent quality, welcoming atmosphere, and easy access from the central neighborhood. Every visit feels unhurried and well organized.',
    verifiedLocal: true
  },
  {
    id: 'rev-2',
    author: 'Chris Lee',
    rating: 5,
    relativeTime: 'a week ago',
    text: 'Placeholder review describing careful attention to detail and calm hospitality. Booking online was straightforward and the appointment started right on time.',
    verifiedLocal: true
  },
  {
    id: 'rev-3',
    author: 'Morgan Patel',
    rating: 5,
    relativeTime: '3 weeks ago',
    text: 'Placeholder review praising the Signature Full Package and the relaxing studio environment. Great care from start to finish.',
    verifiedLocal: true
  },
  {
    id: 'rev-4',
    author: 'Taylor Brooks',
    rating: 5,
    relativeTime: 'a month ago',
    text: 'Convenient location near Central Station. Friendly staff, clear pricing, and reliably strong results every time I stop by after work.',
    verifiedLocal: true
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Classic Matte Jar',
    price: 18,
    size: '100ml Jar',
    description: 'Simple placeholder description for a matte-finish everyday product packaged in a reusable dark glass jar.',
    image: productOneImg
  },
  {
    id: 'prod-2',
    name: 'Signature Botanical Oil',
    price: 22,
    size: '50ml Bottle',
    description: 'Simple placeholder description for a small-batch botanical oil housed in an amber glass bottle.',
    image: productTwoImg
  },
  {
    id: 'prod-3',
    name: 'Everyday Bowl & Cloth Set',
    price: 34,
    size: '2-Piece Set',
    description: 'Simple placeholder description for a neutral ceramic bowl paired with a soft folded cotton cloth.',
    image: productThreeImg
  }
];

export const LOCATION_INFO = {
  address: '123 Main Street, Suite 1, Anytown, 00000',
  shortAddress: '123 Main Street, Anytown',
  postalCode: '00000',
  nearby: '5 minutes walk from Central Station. Conveniently located near Downtown Square and Oak Park.',
  phone: '(000) 000-0000',
  phoneFormatted: '+00000000000',
  whatsapp: '(000) 000-0001',
  whatsappFormatted: '00000000001',
  email: 'contact@example.com',
  transitLines: 'Line A, Line B, Line C, Express Bus 10 & 24',
  mapsUrl: 'https://maps.google.com/?q=123+Main+Street+Anytown+00000'
};
