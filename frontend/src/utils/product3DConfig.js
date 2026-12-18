// Maps all 59 GMS products & 7 custom services to tailored 3D models & uploadable design zones

export const BASE_COLORS = [
  { name: 'GMS Royal Blue', hex: '#0F5298' },
  { name: 'Deep Navy', hex: '#0B2545' },
  { name: 'Pure White', hex: '#F8FAFC' },
  { name: 'Amber Gold', hex: '#F59E0B' },
  { name: 'Crimson Red', hex: '#DC2626' },
  { name: 'Matte Black', hex: '#1E293B' }
];

export const MODEL_CONFIGS = {
  canopy: {
    modelType: 'canopy',
    label: '3D Canopy / Gazebo Tent',
    defaultColor: '#0F5298',
    supportsGlow: false,
    slots: [
      { id: 'top', label: 'Top Roof & Valance Design', hint: 'Logo / brand banner for canopy top & overhang flap' },
      { id: 'back', label: 'Back Wall Design', hint: 'Primary backdrop graphic for rear tent wall' },
      { id: 'front', label: 'Front Skirt / Table Banner', hint: 'Lower front counter / skirt design' }
    ]
  },
  idcard: {
    modelType: 'idcard',
    label: '3D Custom ID Card & Lanyard',
    defaultColor: '#0F5298',
    supportsGlow: false,
    slots: [
      { id: 'front', label: 'Front Side Design', hint: 'Photo, logo, name & designation layout' },
      { id: 'back', label: 'Back Side Design', hint: 'Company address, terms, barcode / QR code' }
    ]
  },
  visitingCard: {
    modelType: 'visitingCard',
    label: '3D Visiting / Business Card',
    defaultColor: '#0B2545',
    supportsGlow: false,
    slots: [
      { id: 'front', label: 'Front Side Artwork', hint: 'Logo, name & contact details' },
      { id: 'back', label: 'Back Side Artwork', hint: 'Services list, QR code or brand pattern' }
    ]
  },
  van: {
    modelType: 'van',
    label: '3D Tata Ace T-Board Mobile Van',
    defaultColor: '#F8FAFC',
    supportsGlow: true,
    slots: [
      { id: 'left', label: 'Left Main Board (8ft × 5ft)', hint: 'Primary wide left-side display artwork' },
      { id: 'right', label: 'Right Main Board (8ft × 5ft)', hint: 'Primary wide right-side display artwork' },
      { id: 'frontWing', label: 'Cab Wing & Top Crown', hint: 'Vertical wing panel behind cab + angled cab crown' },
      { id: 'skirt', label: 'Lower Body Skirt Wrap', hint: 'Lower flatbed wrap on left, right & back' },
      { id: 'back', label: 'Rear Panel Strip', hint: 'Back vertical spine & rear display' }
    ]
  },
  auto: {
    modelType: 'auto',
    label: '3D Auto Rickshaw Hood Branding',
    defaultColor: '#111827',
    supportsGlow: false,
    slots: [
      { id: 'back', label: 'Back Side (36" × 18")', hint: 'Main rear Rexine panel (includes 5"×3" window cutout)' },
      { id: 'left', label: 'Left Side (18" × 18")', hint: 'Left rear hood branding panel' },
      { id: 'right', label: 'Right Side (18" × 18")', hint: 'Right rear hood branding panel' }
    ]
  },
  bus: {
    modelType: 'bus',
    label: '3D City Bus Wrap Branding',
    defaultColor: '#0F5298',
    supportsGlow: false,
    slots: [
      { id: 'left', label: 'Left Bus Side Wrap', hint: 'Full-length left side campaign wrap' },
      { id: 'right', label: 'Right Bus Side Wrap', hint: 'Full-length right side campaign wrap' },
      { id: 'back', label: 'Rear Bus Panel', hint: 'Back windshield / rear body panel' }
    ]
  },
  tricycle: {
    modelType: 'tricycle',
    label: '3D Tricycle Advertising Board',
    defaultColor: '#0F5298',
    supportsGlow: false,
    slots: [
      { id: 'left', label: 'Left Display Board', hint: 'Left side promotional flex/sunboard' },
      { id: 'right', label: 'Right Display Board', hint: 'Right side promotional flex/sunboard' },
      { id: 'back', label: 'Rear Display Board', hint: 'Back panel branding' }
    ]
  },
  signboard: {
    modelType: 'signboard',
    label: '3D LED / Acrylic / Backlit Sign Board',
    defaultColor: '#0B2545',
    supportsGlow: true,
    slots: [
      { id: 'front', label: 'Sign Board Fascia Artwork', hint: 'Storefront logo, lettering & backlit graphic' }
    ]
  },
  noparking: {
    modelType: 'noparking',
    label: '3D No Parking Gate Sign Board',
    defaultColor: '#DC2626',
    supportsGlow: false,
    slots: [
      { id: 'front', label: 'No Parking Board Artwork', hint: 'No Parking graphic + your brand logo & phone' }
    ]
  },
  balloon: {
    modelType: 'balloon',
    label: '3D Floating Sky Balloon',
    defaultColor: '#F8FAFC',
    supportsGlow: false,
    slots: [
      { id: 'wrap', label: '360° Balloon Wrap Design', hint: 'Wide logo/banner graphic wrapped around balloon' }
    ]
  },
  standee: {
    modelType: 'standee',
    label: '3D Roll-Up Standee Banner',
    defaultColor: '#1E293B',
    supportsGlow: false,
    slots: [
      { id: 'front', label: 'Standee Banner Artwork (Vertical)', hint: 'Tall vertical artwork (e.g. 6x3 ft ratio)' }
    ]
  },
  hoarding: {
    modelType: 'hoarding',
    label: '3D Outdoor Hoarding / Unipole Billboard',
    defaultColor: '#1E293B',
    supportsGlow: true,
    slots: [
      { id: 'front', label: 'Billboard / Hoarding Artwork', hint: 'Large-format landscape campaign creative' }
    ]
  },
  screen: {
    modelType: 'screen',
    label: '3D Digital / Screen Showcase',
    defaultColor: '#1E293B',
    supportsGlow: true,
    slots: [
      { id: 'front', label: 'Screen / Campaign Creative', hint: 'Upload your ad creative, website screenshot or poster' }
    ]
  },
  print: {
    modelType: 'print',
    label: '3D Print Collateral (Flyer / Brochure / Poster)',
    defaultColor: '#F8FAFC',
    supportsGlow: false,
    slots: [
      { id: 'front', label: 'Front Page Design', hint: 'Cover / primary print layout' },
      { id: 'back', label: 'Back Page Design', hint: 'Reverse side artwork or details' }
    ]
  }
};

export function supports3DPreview(product) {
  if (!product) return false;

  const id = (product.id || '').toLowerCase();
  const slug = (product.slug || '').toLowerCase();
  const name = (product.name || '').toLowerCase();
  const categorySlug = (product.categorySlug || '').toLowerCase();
  const categoryName = (product.categoryName || '').toLowerCase();
  const text = `${id} ${slug} ${name} ${categorySlug} ${categoryName}`;

  // Exclude non-physical, audio, broadcast, consulting, and digital services
  const excludedCustomIds = ['atl', 'btl', 'digital', 'web', 'design'];
  if (excludedCustomIds.includes(id)) return false;

  const excludedKeywords = [
    'logo',
    'website',
    'digital marketing',
    'fm advertisement',
    'fm-advertisement',
    'radio',
    'tv advertisement',
    'tv-advertisement',
    'cinema',
    'news paper',
    'newspaper',
    'news-paper'
  ];

  if (excludedKeywords.some((kw) => text.includes(kw))) {
    return false;
  }

  return true;
}

export function get3DConfigForProduct(product) {
  if (!supports3DPreview(product)) return null;

  const text = `${product.slug || ''} ${product.id || ''} ${product.name || ''} ${product.categorySlug || ''} ${product.categoryName || ''}`.toLowerCase();

  // Canopy / Gazebo Tents
  if (text.includes('canopy') || text.includes('canopies') || text.includes('gazebo') || text.includes('tent')) {
    return MODEL_CONFIGS.canopy;
  }

  // ID Cards
  if (text.includes('i card') || text.includes('id card') || text.includes('i-card')) {
    return MODEL_CONFIGS.idcard;
  }

  // Visiting Cards
  if (text.includes('visiting card') || text.includes('business card')) {
    return MODEL_CONFIGS.visitingCard;
  }

  // Sky / Inflatable Balloons
  if (text.includes('balloon')) {
    return MODEL_CONFIGS.balloon;
  }

  // Roll-up Standee
  if (text.includes('standee')) {
    return MODEL_CONFIGS.standee;
  }

  // No Parking Boards
  if (text.includes('no parking') || text.includes('no-parking')) {
    return MODEL_CONFIGS.noparking;
  }

  // Auto Rickshaw / Auto Hood / Auto Tops
  if (text.includes('auto rickshaw') || text.includes('auto-rickshaw') || text.includes('auto hood') || text.includes('auto top') || text.includes('auto rexine') || product.id === 'auto') {
    return MODEL_CONFIGS.auto;
  }

  // Bus Advertising
  if (text.includes('bus ')) {
    return MODEL_CONFIGS.bus;
  }

  // Tricycle Advertising
  if (text.includes('tricycle')) {
    return MODEL_CONFIGS.tricycle;
  }

  // Mobile Vans / LED Video Vans / Election Vans / Vehicle Branding
  if (text.includes('van') || text.includes('vehicle')) {
    return MODEL_CONFIGS.van;
  }

  // LED / Acrylic / Backlit / Flex / Display Sign Boards
  if (
    text.includes('sign board') ||
    text.includes('sign-board') ||
    text.includes('backlit') ||
    text.includes('acrylic') ||
    text.includes('flex board') ||
    text.includes('display board') ||
    text.includes('led sign')
  ) {
    return MODEL_CONFIGS.signboard;
  }

  // TV, Cinema, Digital Marketing, Website Design
  if (
    text.includes('tv ') ||
    text.includes('cinema') ||
    text.includes('digital marketing') ||
    text.includes('website') ||
    product.id === 'digital' ||
    product.id === 'web'
  ) {
    return MODEL_CONFIGS.screen;
  }

  // Flyers, Pamphlets, Brochures, Posters, Newspaper, Leaf, Paper, Logo Design
  if (
    text.includes('flyer') ||
    text.includes('pamphlet') ||
    text.includes('brochure') ||
    text.includes('poster') ||
    text.includes('leaf') ||
    text.includes('paper') ||
    text.includes('printing') ||
    text.includes('logo') ||
    product.id === 'design' ||
    product.id === 'printing'
  ) {
    return MODEL_CONFIGS.print;
  }

  // Default: Outdoor Hoarding / Unipole Billboard (covers Outdoor Advertising, ATL, BTL, FM, etc.)
  return MODEL_CONFIGS.hoarding;
}
