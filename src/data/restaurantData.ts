export type MenuCategory = 'All' | 'Biriyanis' | 'Starters & Grill' | 'Beverages';

export interface ImageFraming {
  src: string;
  alt: string;
  objectPosition?: string;
  baseScale?: number;
  transformOrigin?: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'All'>;
  description: string;
  price: number;
  serveNote: string;
  isHotBiryani?: boolean;
  isSignature?: boolean;
  image: ImageFraming;
}

export interface CarouselSlide {
  id: string;
  menuItemId: string;
  label: string;
  title: string;
  subtitle: string;
  price: number;
  image: ImageFraming;
}

export interface GalleryFrame {
  id: string;
  title: string;
  caption: string;
  image: ImageFraming;
}

export interface ReviewItem {
  id: string;
  author: string;
  role: string;
  rating: number;
  quote: string;
}

export const IMAGES = {
  chickenBiryani: '/src/assets/images/hero_royal_chicken_biryani_1797662403034.jpg',
  muttonBiryani: '/src/assets/images/special_mutton_biryani_1797662403828.jpg',
  prawnBiryani: '/src/assets/images/prawn_biryani_1797662404330.jpg',
  eggBiryani: '/src/assets/images/egg_dum_biryani_1797662404698.jpg',
  hyderabadiDumBiryani: '/src/assets/images/hyderabadi_dum_biryani_1797663533957.jpg',
  tandooriChickenBiryani: '/src/assets/images/tandoori_chicken_biryani_1797663534915.jpg',
  chicken65: '/src/assets/images/chicken_65_dish_1797663535683.jpg',
  pepperChicken: '/src/assets/images/pepper_chicken_dish_1797663538075.jpg',
  dragonChicken: '/src/assets/images/dragon_chicken_dish_1797663537729.jpg',
  freshLimeJuice: '/src/assets/images/fresh_lime_juice_drink_1797663536376.jpg',
  startersFeast: '/src/assets/images/tandoori_starters_feast_1797662404909.jpg',
  interior: '/src/assets/images/luxury_restaurant_interior_1797662407093.jpg',
} as const;

export const RESTAURANT_INFO = {
  brand: 'Zafraan',
  fullTitle: 'Zafraan Royal Dum Biriyani House',
  phoneDisplay: '+1 (415) 890-4218',
  whatsappNumber: '14158904218',
  email: 'reservations@zafraanhouse.com',
  address: '418 Crown Heritage Avenue, Culinary Quarter, San Francisco, CA 94108',
  hoursPrimary: 'Mon – Thu · 12:00 PM – 10:30 PM',
  hoursWeekend: 'Fri – Sun · 12:00 PM – 11:30 PM',
  mapsUrl: 'https://maps.google.com/?q=San+Francisco+CA+94108',
  instagramUrl: 'https://instagram.com',
  facebookUrl: 'https://facebook.com',
  deliveryThreshold: 45,
};

export const MENU_CATEGORIES: MenuCategory[] = [
  'All',
  'Biriyanis',
  'Starters & Grill',
  'Beverages',
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'royal-chicken-biryani',
    name: 'Royal Chicken Biriyani',
    category: 'Biriyanis',
    description: 'Slow-cooked saffron basmati layered with spiced chicken and golden shallots.',
    price: 16.9,
    serveNote: 'Serves 1–2',
    isHotBiryani: true,
    image: {
      src: IMAGES.chickenBiryani,
      alt: 'Royal Chicken Biriyani steaming in a hammered copper handi',
      objectPosition: '50% 56%',
      baseScale: 1.03,
      transformOrigin: '50% 56%',
    },
  },
  {
    id: 'special-mutton-biryani',
    name: 'Special Mutton Biriyani',
    category: 'Biriyanis',
    description: 'Tender bone-in goat braised overnight with aged rice, ghee, and rosewater.',
    price: 21.9,
    serveNote: 'Serves 1–2',
    isHotBiryani: true,
    isSignature: true,
    image: {
      src: IMAGES.muttonBiryani,
      alt: 'Special Mutton Biriyani in a dark bronze handi beside candlelight',
      objectPosition: '50% 52%',
      baseScale: 1.02,
      transformOrigin: '50% 52%',
    },
  },
  {
    id: 'hyderabadi-dum-biryani',
    name: 'Hyderabadi Dum Biriyani',
    category: 'Biriyanis',
    description: 'Kacchi-style pastry-sealed pot biriyani with saffron milk, salan, and raita.',
    price: 18.5,
    serveNote: 'Serves 1–2',
    isHotBiryani: true,
    image: {
      src: IMAGES.hyderabadiDumBiryani,
      alt: 'Hyderabadi Dum Biriyani in a cracked wheat-pastry sealed brass handi with salan and raita',
      objectPosition: '50% 50%',
      baseScale: 1.01,
      transformOrigin: '50% 50%',
    },
  },
  {
    id: 'tandoori-chicken-biryani',
    name: 'Tandoori Chicken Biriyani',
    category: 'Biriyanis',
    description: 'Char-smoked tandoori leg quarter resting over fragrant saffron basmati rice.',
    price: 19.5,
    serveNote: 'Serves 1–2',
    isHotBiryani: true,
    image: {
      src: IMAGES.tandooriChickenBiryani,
      alt: 'Smoky Tandoori Chicken Biriyani with blister-charred leg quarter in black hammered bowl',
      objectPosition: '50% 50%',
      baseScale: 1.01,
      transformOrigin: '50% 50%',
    },
  },
  {
    id: 'prawn-biryani',
    name: 'Prawn Biriyani',
    category: 'Biriyanis',
    description: 'Seared jumbo tiger prawns glazed in coastal spice over saffron rice.',
    price: 22.9,
    serveNote: 'Serves 1–2',
    isHotBiryani: true,
    image: {
      src: IMAGES.prawnBiryani,
      alt: 'Coastal Prawn Biriyani with seared tiger prawns and charred lime',
      objectPosition: '52% 48%',
      baseScale: 1.02,
      transformOrigin: '52% 48%',
    },
  },
  {
    id: 'egg-biryani',
    name: 'Egg Biriyani',
    category: 'Biriyanis',
    description: 'Roasted masala-coated eggs nestled in aromatic handi-steamed basmati.',
    price: 13.9,
    serveNote: 'Serves 1',
    isHotBiryani: true,
    image: {
      src: IMAGES.eggBiryani,
      alt: 'Royal Egg Biriyani in a blackened clay pot with brass spoon',
      objectPosition: '48% 48%',
      baseScale: 1.03,
      transformOrigin: '48% 48%',
    },
  },
  {
    id: 'chicken-65',
    name: 'Chicken 65',
    category: 'Starters & Grill',
    description: 'Crisp crimson bites tempered with crackling curry leaves and green chili.',
    price: 12.5,
    serveNote: 'Starter',
    image: {
      src: IMAGES.chicken65,
      alt: 'Crispy crimson Chicken 65 on dark slate with fried curry leaves and mint dip',
      objectPosition: '50% 52%',
      baseScale: 1.01,
      transformOrigin: '50% 52%',
    },
  },
  {
    id: 'pepper-chicken',
    name: 'Pepper Chicken',
    category: 'Starters & Grill',
    description: 'Pan-roasted chicken glazed in freshly cracked Tellicherry black pepper.',
    price: 13.5,
    serveNote: 'Starter',
    image: {
      src: IMAGES.pepperChicken,
      alt: 'Glossy dark Pepper Chicken sizzling in cast-iron skillet with cracked black pepper',
      objectPosition: '50% 50%',
      baseScale: 1.01,
      transformOrigin: '50% 50%',
    },
  },
  {
    id: 'dragon-chicken',
    name: 'Dragon Chicken',
    category: 'Starters & Grill',
    description: 'Caramelized glazed chicken tossed with roasted cashews, chilies, and sesame.',
    price: 13.9,
    serveNote: 'Starter',
    image: {
      src: IMAGES.dragonChicken,
      alt: 'Glazed Dragon Chicken strips with golden cashews, red chilies, sesame, and scallions',
      objectPosition: '50% 52%',
      baseScale: 1.01,
      transformOrigin: '50% 52%',
    },
  },
  {
    id: 'grill-chicken',
    name: 'Grill Chicken',
    category: 'Starters & Grill',
    description: 'Flame-charred whole-spice marinated platter served with mint chutney.',
    price: 17.9,
    serveNote: 'Half / Shareable',
    image: {
      src: IMAGES.startersFeast,
      alt: 'Flame-grilled spiced chicken platter served on dark slate with mint chutney',
      objectPosition: '50% 50%',
      baseScale: 1.02,
      transformOrigin: '50% 50%',
    },
  },
  {
    id: 'tandoori-chicken',
    name: 'Tandoori Chicken',
    category: 'Starters & Grill',
    description: 'Clay-oven roasted chicken steeped in hung yogurt and Kashmiri chili.',
    price: 18.5,
    serveNote: 'Half / Shareable',
    image: {
      src: IMAGES.startersFeast,
      alt: 'Traditional smoky Tandoori Chicken drumstick steaming from the clay oven',
      objectPosition: '72% 30%',
      baseScale: 2.38,
      transformOrigin: '72% 31%',
    },
  },
  {
    id: 'fresh-lime-juice',
    name: 'Fresh Lime Juice',
    category: 'Beverages',
    description: 'Hand-pressed key lime served chilled with black salt and garden mint.',
    price: 4.5,
    serveNote: 'Chilled Crystal',
    image: {
      src: IMAGES.freshLimeJuice,
      alt: 'Chilled Fresh Lime Juice in fluted crystal glass with lime wheels, mint, and brass straw',
      objectPosition: '50% 48%',
      baseScale: 1.01,
      transformOrigin: '50% 48%',
    },
  },
];

export const HERO_SLIDES = [
  {
    src: IMAGES.chickenBiryani,
    alt: 'Ultra-realistic steaming Royal Chicken Dum Biriyani in a dark copper handi',
  },
  {
    src: IMAGES.hyderabadiDumBiryani,
    alt: 'Pastry-sealed Hyderabadi Dum Biriyani steaming in an earthen brass pot',
  },
  {
    src: IMAGES.tandooriChickenBiryani,
    alt: 'Smoky Tandoori Chicken Biriyani with flame-charred leg quarter',
  },
];

export const CAROUSEL_SLIDES: CarouselSlide[] = [
  {
    id: 'slide-chicken',
    menuItemId: 'royal-chicken-biryani',
    label: '01 · House Classic',
    title: 'Royal Chicken Biriyani',
    subtitle: 'Aged basmati, saffron milk, and tender spice-roasted chicken sealed in copper.',
    price: 16.9,
    image: {
      src: IMAGES.chickenBiryani,
      alt: 'Royal Chicken Biriyani steaming in hammered copper handi',
      objectPosition: '50% 56%',
    },
  },
  {
    id: 'slide-mutton',
    menuItemId: 'special-mutton-biryani',
    label: '02 · Chef’s Reserve',
    title: 'Special Mutton Biriyani',
    subtitle: 'Slow-braised bone-in mutton layered with rose petals, ghee, and caramelized shallots.',
    price: 21.9,
    image: {
      src: IMAGES.muttonBiryani,
      alt: 'Special Mutton Biriyani in dark bronze serving vessel',
      objectPosition: '50% 50%',
    },
  },
  {
    id: 'slide-egg',
    menuItemId: 'egg-biryani',
    label: '03 · Clay Pot Craft',
    title: 'Egg Dum Biriyani',
    subtitle: 'Golden-roasted halved eggs over fragrant saffron-streaked basmati rice.',
    price: 13.9,
    image: {
      src: IMAGES.eggBiryani,
      alt: 'Egg Dum Biriyani served in a blackened clay handi',
      objectPosition: '50% 48%',
    },
  },
  {
    id: 'slide-prawn',
    menuItemId: 'prawn-biryani',
    label: '04 · Coastal Catch',
    title: 'Prawn Biriyani',
    subtitle: 'Charred jumbo tiger prawns kissed with curry leaves and smoky coastal lime.',
    price: 22.9,
    image: {
      src: IMAGES.prawnBiryani,
      alt: 'Prawn Biriyani topped with seared tiger prawns',
      objectPosition: '50% 48%',
    },
  },
  {
    id: 'slide-dum',
    menuItemId: 'hyderabadi-dum-biryani',
    label: '05 · Heritage Seal',
    title: 'Special Dum Biriyani',
    subtitle: 'Steamed under pastry crust to lock in cardamom, star anise, and delicate mint aroma.',
    price: 18.5,
    image: {
      src: IMAGES.hyderabadiDumBiryani,
      alt: 'Pastry-sealed Special Hyderabadi Dum Biriyani cracked open with salan and raita',
      objectPosition: '50% 50%',
    },
  },
];

export const GALLERY_FRAMES: GalleryFrame[] = [
  {
    id: 'gal-1',
    title: 'The Grand Brass Hall',
    caption: 'Warm pendant pools over carved walnut tables',
    image: {
      src: IMAGES.interior,
      alt: 'Grand dining hall of Zafraan with brass pendant lamps and dark stone walls',
      objectPosition: '50% 50%',
    },
  },
  {
    id: 'gal-2',
    title: 'Pastry-Sealed Dum Handi',
    caption: 'Cracked tableside to release saffron aroma',
    image: {
      src: IMAGES.hyderabadiDumBiryani,
      alt: 'Hyderabadi dum biriyani pastry crust cracked open beside mirchi ka salan',
      objectPosition: '50% 50%',
    },
  },
  {
    id: 'gal-3',
    title: 'Live Tandoor Fire',
    caption: 'Smoky charred finishes directly over glowing embers',
    image: {
      src: IMAGES.tandooriChickenBiryani,
      alt: 'Tandoori chicken biriyani beside glowing clay tandoor flames',
      objectPosition: '50% 50%',
    },
  },
  {
    id: 'gal-4',
    title: 'Cast-Iron Pepper Roast',
    caption: 'Sizzling Tellicherry spice served hot to the table',
    image: {
      src: IMAGES.pepperChicken,
      alt: 'Sizzling black pepper chicken in cast-iron skillet',
      objectPosition: '50% 50%',
    },
  },
  {
    id: 'gal-5',
    title: 'Artisan Small Plates',
    caption: 'Crisp fiery starters crafted to pair with biriyani',
    image: {
      src: IMAGES.dragonChicken,
      alt: 'Glazed dragon chicken with cashews and red chilies',
      objectPosition: '50% 52%',
    },
  },
  {
    id: 'gal-6',
    title: 'The Citrus Bar',
    caption: 'Hand-pressed chilled coolers in fluted crystal',
    image: {
      src: IMAGES.freshLimeJuice,
      alt: 'Chilled fresh lime juice on dark stone bar counter',
      objectPosition: '50% 48%',
    },
  },
];

export const CUSTOMER_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Aarav Mehta',
    role: 'Culinary Writer · San Francisco',
    rating: 5,
    quote:
      'The moment the copper handi lid lifted, saffron and cardamom filled the table. Easily the finest mutton dum biriyani I have tasted in years.',
  },
  {
    id: 'rev-2',
    author: 'Priya Subramanian',
    role: 'Regular Guest · Evening Dining',
    rating: 5,
    quote:
      'Every grain of rice stays feather-light and distinct. Pair the Royal Chicken Biriyani with Chicken 65 and fresh lime juice—it is unforgettable.',
  },
  {
    id: 'rev-3',
    author: 'Daniel Brooks',
    role: 'Architectural Photographer · Bay Area',
    rating: 5,
    quote:
      'Dim brass lighting, deeply serene ambiance, and coastal prawn biriyani that hits every note of smoke, warmth, and restraint.',
  },
  {
    id: 'rev-4',
    author: 'Kavya Nair',
    role: 'Private Celebration Host',
    rating: 5,
    quote:
      'We ordered for twelve via WhatsApp and everything arrived piping hot, sealed properly, and tasting as though we were still seated inside the hall.',
  },
];

export function formatPrice(amount: number): string {
  return `$${amount.toFixed(2)}`;
}

export function buildWhatsAppOrderUrl(
  items: Array<{ item: MenuItem; quantity: number }>,
  total: number
): string {
  const lines = [
    `Hello ${RESTAURANT_INFO.brand}, I would like to place an order:`,
    '',
    ...items.map(
      ({ item, quantity }) =>
        `• ${quantity} × ${item.name} — ${formatPrice(item.price * quantity)}`
    ),
    '',
    `Subtotal: ${formatPrice(total)}`,
    'Please confirm availability and delivery time. Thank you!',
  ];
  const encoded = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encoded}`;
}
