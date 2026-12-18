// Real advertising portfolio curated strictly from authentic GMS photography on https://globalmarketingsolutions.in/
// Organized into the 6 required portfolio exploration categories without fabricating client names or results.

export const portfolioCategories = [
  { id: 'all', label: 'All Projects' },
  { id: 'mobile-van', label: 'Mobile Van Advertising' },
  { id: 'outdoor', label: 'Outdoor Advertising' },
  { id: 'branding', label: 'Transit & Vehicle Branding' },
  { id: 'signage', label: 'Signage & LED Boards' },
  { id: 'printing', label: 'Commercial Printing' },
  { id: 'promotional', label: 'Promotional Campaigns' }
];

export const portfolioItems = [
  {
    id: 'client-swiggy',
    title: 'Swiggy — Multi-Format Hyderabad Campaign',
    category: 'mobile-van',
    categoryLabel: 'Mobile Van Advertising',
    format: 'Mobile Van, Canopy, Hoarding & Signage',
    location: 'Hyderabad, Telangana',
    image: '/images/clients/Swiggy/smobilevan.jpeg',
    productSlug: 'mobile-van-branding-service',
    description: 'End-to-end 360° outdoor execution for Swiggy including Mobile Vans, Canopy Tents, Outdoor Hoardings, 3D Letter Boards, No Parking Boards, Tricycles & Promotional T-Shirts.',
    gallery: [
      { image: '/images/clients/Swiggy/smobilevan.jpeg', caption: 'Swiggy Mobile Van Advertising Campaign' },
      { image: '/images/clients/Swiggy/scanopytent.jpeg', caption: 'Swiggy Promotional Canopy Tent Activation' },
      { image: '/images/clients/Swiggy/shoding.jpeg', caption: 'Swiggy Large-Format Outdoor Hoarding' },
      { image: '/images/clients/Swiggy/sletterboard.jpeg', caption: 'Swiggy 3D LED Letter Sign Board' },
      { image: '/images/clients/Swiggy/snpb.jpeg', caption: 'Swiggy Branded No Parking Sign Boards' },
      { image: '/images/clients/Swiggy/spromotion.jpeg', caption: 'Swiggy On-Ground Brand Promotion' },
      { image: '/images/clients/Swiggy/strycycle.jpeg', caption: 'Swiggy Tricycle Advertising Board' },
      { image: '/images/clients/Swiggy/stshirt.jpeg', caption: 'Swiggy Custom Printed Promotional T-Shirts' }
    ]
  },
  {
    id: 'client-bigbasket',
    title: 'BigBasket — Transit & Hyperlocal Print Drive',
    category: 'branding',
    categoryLabel: 'Transit & Vehicle Branding',
    format: 'Auto Tops, Newspaper Ads & Pamphlets',
    location: 'Hyderabad, Telangana',
    image: '/images/clients/Bigbasket/bautotop.jpeg',
    productSlug: 'auto-hood-advertising',
    description: 'High-frequency neighbourhood branding for BigBasket featuring Auto Top Rexine Hoods, No Parking Boards, Newspaper Ads & Pamphlet Distribution.',
    gallery: [
      { image: '/images/clients/Bigbasket/bautotop.jpeg', caption: 'BigBasket Auto Top Rexine Hood Branding' },
      { image: '/images/clients/Bigbasket/bnewspaper.jpeg', caption: 'BigBasket Newspaper Print Advertisement' },
      { image: '/images/clients/Bigbasket/bnpb.jpeg', caption: 'BigBasket Branded No Parking Boards' },
      { image: '/images/clients/Bigbasket/bpamphlet.jpeg', caption: 'BigBasket Hyperlocal Pamphlet Campaign' }
    ]
  },
  {
    id: 'client-kubera',
    title: 'Kubera — 360° Roadshow & Sky Balloon Launch',
    category: 'outdoor',
    categoryLabel: 'Outdoor Advertising',
    format: 'Mobile Van, Sky Balloon, Auto & Standees',
    location: 'Hyderabad, Telangana',
    image: '/images/clients/Kubera/MobileVan.jpeg',
    productSlug: 'promotional-sky-balloon',
    description: 'Complete launch activation for Kubera combining Mobile Van Roadshows, Sky Balloons, Auto Tops, Flex Banners, Roll-Up Standees & Tricycles.',
    gallery: [
      { image: '/images/clients/Kubera/MobileVan.jpeg', caption: 'Kubera Mobile Van Roadshow' },
      { image: '/images/clients/Kubera/SkyBalloon.jpeg', caption: 'Kubera High-Altitude Sky Balloon' },
      { image: '/images/clients/Kubera/AutoTop.jpeg', caption: 'Kubera Auto Rickshaw Top Branding' },
      { image: '/images/clients/Kubera/FlexBanner.jpeg', caption: 'Kubera Outdoor Flex Banner' },
      { image: '/images/clients/Kubera/RollUpStand.jpeg', caption: 'Kubera Roll-Up Standee Display' },
      { image: '/images/clients/Kubera/TryCycle.jpeg', caption: 'Kubera Tricycle Advertising' },
      { image: '/images/clients/Kubera/Rounds.jpeg', caption: 'Kubera Pole & Round Kiosk Branding' }
    ]
  },
  {
    id: 'client-roop-sagar',
    title: 'Roop Sagar — Retail Outdoor & Street Branding',
    category: 'promotional',
    categoryLabel: 'Promotional Campaigns',
    format: 'Mobile Van, Pole Boards, NPB & Print',
    location: 'Hyderabad, Telangana',
    image: '/images/clients/RoopSagar/rmobile.jpeg',
    productSlug: 'mobile-van-branding-service',
    description: 'Comprehensive retail campaign for Roop Sagar across Mobile Vans, Pole Boards, No Parking Boards, Tricycles, Pamphlets & Promotional T-Shirts.',
    gallery: [
      { image: '/images/clients/RoopSagar/rmobile.jpeg', caption: 'Roop Sagar Mobile Van Advertising' },
      { image: '/images/clients/RoopSagar/rpoleboards.jpeg', caption: 'Roop Sagar Street Pole Boards' },
      { image: '/images/clients/RoopSagar/rnpb.jpeg', caption: 'Roop Sagar No Parking Sign Boards' },
      { image: '/images/clients/RoopSagar/rround.jpeg', caption: 'Roop Sagar Round Display Boards' },
      { image: '/images/clients/RoopSagar/rtrycycle.jpeg', caption: 'Roop Sagar Tricycle Branding' },
      { image: '/images/clients/RoopSagar/rpamphlet.jpeg', caption: 'Roop Sagar Commercial Pamphlet Printing' },
      { image: '/images/clients/RoopSagar/rpamphletd.jpeg', caption: 'Roop Sagar Door-to-Door Distribution' },
      { image: '/images/clients/RoopSagar/rtshirt.jpeg', caption: 'Roop Sagar Branded Staff T-Shirts' }
    ]
  },
  {
    id: 'client-indriya',
    title: 'Indriya Jewellery — Premium Mobile Van & Print',
    category: 'mobile-van',
    categoryLabel: 'Mobile Van Advertising',
    format: 'Mobile Van & Luxury Pamphlets',
    location: 'Hyderabad, Telangana',
    image: '/images/clients/Indriya/imobilevan.jpeg',
    productSlug: 'night-visibility-mobile-van-advertisement-service',
    description: 'High-impact jewellery launch roadshow for Indriya featuring branded Mobile Display Vans and luxury glossy pamphlet inserts.',
    gallery: [
      { image: '/images/clients/Indriya/imobilevan.jpeg', caption: 'Indriya Jewellery Mobile Van Roadshow' },
      { image: '/images/clients/Indriya/ipamphlet.jpeg', caption: 'Indriya Luxury Pamphlet Printing' }
    ]
  },
  {
    id: 'client-sri-sitara',
    title: 'Sri Sitara Collections — LED Signage & Launch',
    category: 'signage',
    categoryLabel: 'Signage & LED Boards',
    format: 'LED Sign Board, Photo Booth & Tricycle',
    location: 'Hyderabad, Telangana',
    image: '/images/clients/SriSitaraCollections/Ledsignboard.jpeg',
    productSlug: 'led-letter-acrylic-sign-board',
    description: 'Complete retail branding for Sri Sitara Collections including illuminated 3D LED Sign Boards, Launch Photo Booth, Tricycle Ads & Pamphlets.',
    gallery: [
      { image: '/images/clients/SriSitaraCollections/Ledsignboard.jpeg', caption: 'Sri Sitara 3D LED Storefront Sign Board' },
      { image: '/images/clients/SriSitaraCollections/photobhoot.jpeg', caption: 'Sri Sitara Grand Launch Photo Booth' },
      { image: '/images/clients/SriSitaraCollections/Trycycle.jpeg', caption: 'Sri Sitara Tricycle Branding' },
      { image: '/images/clients/SriSitaraCollections/pamphlet.jpeg', caption: 'Sri Sitara Pamphlet Printing' }
    ]
  },
  {
    id: 'client-awasa',
    title: 'Awasa — Brand Identity & Campaign Collateral',
    category: 'printing',
    categoryLabel: 'Commercial Printing',
    format: 'Brand Collateral & Outdoor Creatives',
    location: 'Hyderabad, Telangana',
    image: '/images/clients/Awasa/a1.png',
    productSlug: 'brochure-printing-service',
    description: 'Visual branding and promotional campaign series executed by GMS for Awasa across print and outdoor touchpoints.',
    gallery: [
      { image: '/images/clients/Awasa/a1.png', caption: 'Awasa Campaign Visual 1' },
      { image: '/images/clients/Awasa/a2.png', caption: 'Awasa Campaign Visual 2' },
      { image: '/images/clients/Awasa/a3.png', caption: 'Awasa Campaign Visual 3' },
      { image: '/images/clients/Awasa/a4.png', caption: 'Awasa Campaign Visual 4' },
      { image: '/images/clients/Awasa/a5.png', caption: 'Awasa Campaign Visual 5' }
    ]
  },
  {
    id: 'client-laadly',
    title: 'Laadly — Full Branding & Promotional Suite',
    category: 'promotional',
    categoryLabel: 'Promotional Campaigns',
    format: 'Campaign Creatives & Print Media',
    location: 'Hyderabad, Telangana',
    image: '/images/clients/Laadly/l1.png',
    productSlug: 'poster-printing-service',
    description: 'Multi-channel promotional branding and marketing deliverables created by GMS for Laadly.',
    gallery: [
      { image: '/images/clients/Laadly/l1.png', caption: 'Laadly Campaign Showcase 1' },
      { image: '/images/clients/Laadly/l2.png', caption: 'Laadly Campaign Showcase 2' },
      { image: '/images/clients/Laadly/l3.png', caption: 'Laadly Campaign Showcase 3' },
      { image: '/images/clients/Laadly/l4.png', caption: 'Laadly Campaign Showcase 4' },
      { image: '/images/clients/Laadly/l5.png', caption: 'Laadly Campaign Showcase 5' }
    ]
  },
  {
    id: 'client-teakit',
    title: 'Teakit — Café Branding & Print Showcase',
    category: 'printing',
    categoryLabel: 'Commercial Printing',
    format: 'Brand Packaging & Promotional Print',
    location: 'Hyderabad, Telangana',
    image: '/images/clients/Teakit/1.png',
    productSlug: 'flyers-printing-service',
    description: 'Complete visual branding and promotional print campaign executed for Teakit.',
    gallery: [
      { image: '/images/clients/Teakit/1.png', caption: 'Teakit Branding Execution 1' },
      { image: '/images/clients/Teakit/2.png', caption: 'Teakit Branding Execution 2' },
      { image: '/images/clients/Teakit/3.png', caption: 'Teakit Branding Execution 3' },
      { image: '/images/clients/Teakit/4.png', caption: 'Teakit Branding Execution 4' }
    ]
  },
  {
    id: 'client-vayago',
    title: 'Vayago — Mobile Van & Street Activation',
    category: 'mobile-van',
    categoryLabel: 'Mobile Van Advertising',
    format: 'Mobile Van, Pamphlets & T-Shirts',
    location: 'Hyderabad, Telangana',
    image: '/images/clients/Vayago/vmobilevan.jpg',
    productSlug: 'promotional-advertising-van',
    description: 'Hyperlocal mobile van roadshow paired with promoter T-shirts and pamphlet distribution for Vayago.',
    gallery: [
      { image: '/images/clients/Vayago/vmobilevan.jpg', caption: 'Vayago Mobile Van Roadshow' },
      { image: '/images/clients/Vayago/vpamphletd.jpg', caption: 'Vayago Pamphlet Distribution' },
      { image: '/images/clients/Vayago/vtshirt.jpg', caption: 'Vayago Promotional T-Shirts' }
    ]
  },
  {
    id: 'client-kva',
    title: 'KVA — Institutional Branding & Signage',
    category: 'signage',
    categoryLabel: 'Signage & LED Boards',
    format: 'Outdoor Signage & Campus Branding',
    location: 'Hyderabad, Telangana',
    image: '/images/clients/KVA/kva1.jpeg',
    productSlug: 'customised-flex-board',
    description: 'Complete campus signage, outdoor banners, and admission promotion visuals executed for KVA.',
    gallery: [
      { image: '/images/clients/KVA/kva1.jpeg', caption: 'KVA Branding Execution 1' },
      { image: '/images/clients/KVA/kva2.jpeg', caption: 'KVA Branding Execution 2' },
      { image: '/images/clients/KVA/kva3.jpeg', caption: 'KVA Branding Execution 3' },
      { image: '/images/clients/KVA/kva4.jpeg', caption: 'KVA Branding Execution 4' }
    ]
  },
  {
    id: 'client-politics',
    title: 'Telangana & AP Election Campaign Fleet',
    category: 'promotional',
    categoryLabel: 'Promotional Campaigns',
    format: 'Election Vans, Banners & Rally Media',
    location: 'Telangana & Andhra Pradesh',
    image: '/images/clients/Politics/bjp.jpeg',
    productSlug: 'mild-steel-election-campaign-van',
    description: 'Large-scale election roadshow vehicles, LED rally vans, and outdoor visibility campaigns executed across Telangana and Andhra Pradesh.',
    gallery: [
      { image: '/images/clients/Politics/bjp.jpeg', caption: 'BJP Election Campaign Execution' },
      { image: '/images/clients/Politics/congress.jpeg', caption: 'Congress Election Campaign 1' },
      { image: '/images/clients/Politics/congrss1.jpeg', caption: 'Congress Election Campaign 2' },
      { image: '/images/clients/Politics/trs.jpeg', caption: 'BRS Election Campaign Execution' },
      { image: '/images/clients/Politics/tdp.jpeg', caption: 'TDP Election Campaign 1' },
      { image: '/images/clients/Politics/tdp1.jpeg', caption: 'TDP Election Campaign 2' },
      { image: '/images/clients/Politics/tdp2.jpeg', caption: 'TDP Election Campaign 3' }
    ]
  },
  {
    id: 'client-jiva',
    title: 'Jiva — Branded Mobile Van Roadshow',
    category: 'mobile-van',
    categoryLabel: 'Mobile Van Advertising',
    format: 'Mobile Van Advertising',
    location: 'Hyderabad, Telangana',
    image: '/images/clients/Jiva/jmobilevan.jpeg',
    productSlug: 'mobile-van-branding-service',
    description: 'Dedicated city-wide mobile van branding campaign executed for Jiva across key Hyderabad corridors.',
    gallery: [
      { image: '/images/clients/Jiva/jmobilevan.jpeg', caption: 'Jiva Branded Mobile Van Campaign' }
    ]
  },
  {
    id: 'port-1',
    title: 'High-Definition LED Video Van Campaign',
    category: 'mobile-van',
    categoryLabel: 'Mobile Van Advertising',
    format: 'LED Video Vans Rental Service',
    location: 'Hyderabad, Telangana',
    image: 'https://5.imimg.com/data5/SELLER/Default/2025/7/527755794/AY/HF/HF/49690461/led-video-van-rental-1000x1000.jpg',
    productSlug: 'led-video-vans-rental-service',
    description: 'Mobile LED video van equipped with high-luminance outdoor screen and integrated PA audio for high-footfall urban roadshows.'
  },
  {
    id: 'port-2',
    title: 'Night-Visibility Illuminated Mobile Van Fleet',
    category: 'mobile-van',
    categoryLabel: 'Mobile Van Advertising',
    format: 'Night Visibility Mobile Van Advertisement',
    location: 'Hyderabad, Telangana',
    image: 'https://5.imimg.com/data5/SELLER/Default/2023/3/292927930/VE/YE/BK/49690461/mobile-vans-advertisement-services-1000x1000.jpeg',
    productSlug: 'night-visibility-mobile-van-advertisement-service',
    description: 'Backlit and high-contrast mobile van execution engineered for evening and night-time brand visibility across commercial corridors.'
  },
  {
    id: 'port-3',
    title: 'Custom Mild Steel Election & Roadshow Campaign Van',
    category: 'mobile-van',
    categoryLabel: 'Mobile Van Advertising',
    format: 'Mild Steel Election Campaign Van',
    location: 'Telangana Regional Routes',
    image: 'https://5.imimg.com/data5/SELLER/Default/2024/2/383969565/DL/ER/YJ/49690461/mild-steel-election-campaign-van-1000x1000.jpg',
    productSlug: 'mild-steel-election-campaign-van',
    description: 'Heavy-duty custom fabricated mild steel campaign vehicle featuring full-wrap branding, speaker arrays, and public address staging.'
  },
  {
    id: 'port-4',
    title: 'Promotional Advertising Van Fabrication',
    category: 'mobile-van',
    categoryLabel: 'Mobile Van Advertising',
    format: 'Promotional Advertising Van',
    location: 'Hyderabad, Telangana',
    image: 'https://5.imimg.com/data5/SELLER/Default/2024/12/473731350/VK/NS/UL/49690461/promotional-advertising-van-1000x1000.jpg',
    productSlug: 'promotional-advertising-van',
    description: 'Custom exterior fabrication with dual-side display panels and LED integration for regional mobile marketing.'
  },
  {
    id: 'port-5',
    title: 'Large-Format Outdoor Hoarding & Billboard Media',
    category: 'outdoor',
    categoryLabel: 'Outdoor Advertising',
    format: 'Outdoor Advertising Service',
    location: 'Prime Junctions, Hyderabad',
    image: 'https://5.imimg.com/data5/SELLER/Default/2025/7/528562432/FE/RT/AY/49690461/outdoor-advertising-service-1000x1000.jpg',
    productSlug: 'outdoor-advertising-service',
    description: 'High-elevation outdoor billboard and unipole hoarding placement delivering continuous 24/7 commuter visibility.'
  },
  {
    id: 'port-6',
    title: 'Arterial Highway Billboard Execution',
    category: 'outdoor',
    categoryLabel: 'Outdoor Advertising',
    format: 'Route Optimization & Outdoor Media',
    location: 'Hyderabad Metropolitan Area',
    image: 'https://5.imimg.com/data5/SELLER/Default/2023/3/296520114/GW/TV/CO/49690461/outdoor-advertising-1000x1000.jpeg',
    productSlug: 'outdoor-advertising-service',
    description: 'Weather-resistant flex and structural outdoor display engineered for long-distance readability on arterial roads.'
  },
  {
    id: 'port-7',
    title: 'Targeted Auto Rickshaw Back-Panel & Hood Fleet',
    category: 'branding',
    categoryLabel: 'Transit & Vehicle Branding',
    format: 'Targeted Auto Rickshaw Advertising Service',
    location: 'Hyderabad Urban Routes',
    image: 'https://5.imimg.com/data5/SELLER/Default/2025/7/528567385/II/XF/IC/49690461/auto-rickshaw-advertising-service-1000x1000.jpg',
    productSlug: 'targeted-auto-rickshaw-advertising-service',
    description: 'High-frequency transit branding across daily passenger auto rickshaws penetrating dense residential and shopping zones.'
  },
  {
    id: 'port-8',
    title: 'Weatherproof Rexine Auto Hood Branding',
    category: 'branding',
    categoryLabel: 'Transit & Vehicle Branding',
    format: 'Auto Hood Advertising',
    location: 'Hyderabad & Secunderabad',
    image: 'https://5.imimg.com/data5/SELLER/Default/2026/9/642771498/DJ/WK/BH/49690461/auto-hood-advertising-1000x1000.jpeg',
    productSlug: 'auto-hood-advertising',
    description: 'Custom solvent-printed Rexine auto hoods providing 360-degree street-level brand recall.'
  },
  {
    id: 'port-9',
    title: 'City Bus Full-Panel Transit Branding',
    category: 'branding',
    categoryLabel: 'Transit & Vehicle Branding',
    format: 'Bus Advertising Service',
    location: 'Hyderabad Commuter Corridors',
    image: 'https://5.imimg.com/data5/SELLER/Default/2025/7/528559185/FI/IZ/MA/49690461/bus-advertising-service-1000x1000.jpg',
    productSlug: 'bus-advertising-service',
    description: 'High-impact exterior bus wrap designed to reach thousands of daily commuters across major city routes.'
  },
  {
    id: 'port-10',
    title: 'Commercial Fleet & Mobile Van Vinyl Graphics',
    category: 'branding',
    categoryLabel: 'Transit & Vehicle Branding',
    format: 'Mobile Van Branding Service',
    location: 'Hyderabad, Telangana',
    image: 'https://5.imimg.com/data5/SELLER/Default/2023/4/298465264/PS/RW/WN/49690461/mobile-van-branding-services-1000x1000.jpg',
    productSlug: 'mobile-van-branding-service',
    description: 'Full-body vehicle graphics and protective lamination turning commercial vans into mobile brand ambassadors.'
  },
  {
    id: 'port-11',
    title: 'Eco-Friendly Tricycle Billboard Campaign',
    category: 'branding',
    categoryLabel: 'Transit & Vehicle Branding',
    format: 'Tricycle Advertising Service',
    location: 'Local Markets, Hyderabad',
    image: 'https://5.imimg.com/data5/SELLER/Default/2025/7/528565222/VM/ZY/ER/49690461/tricycle-advertising-service-1000x1000.jpg',
    productSlug: 'tricycle-advertising-service',
    description: 'Grassroots mobile tricycle display boards navigating high-density marketplaces and pedestrian zones.'
  },
  {
    id: 'port-12',
    title: '3D Illuminated Acrylic Letter Facade Signage',
    category: 'signage',
    categoryLabel: 'Signage & LED Boards',
    format: 'LED Letter Acrylic Sign Board',
    location: 'Hyderabad Commercial Hub',
    image: 'https://5.imimg.com/data5/SELLER/Default/2023/4/298458561/IG/RO/TI/49690461/led-acrylic-letter-sign-board-1000x1000.jpeg',
    productSlug: 'led-letter-acrylic-sign-board',
    description: 'Precision-routed 3D acrylic letters with high-brightness internal LED modules for premium storefront presence.'
  },
  {
    id: 'port-13',
    title: 'Architectural LED Backlit Retail Signage',
    category: 'signage',
    categoryLabel: 'Signage & LED Boards',
    format: 'LED Backlit Signs',
    location: 'Hyderabad, Telangana',
    image: 'https://5.imimg.com/data5/SELLER/Default/2023/3/296324636/KS/NW/PO/49690461/led-signage-board-1000x1000.jpeg',
    productSlug: 'led-backlit-signs',
    description: 'Evenly diffused LED backlit fascia board engineered for crisp day-and-night brand visibility.'
  },
  {
    id: 'port-14',
    title: 'High-Luminance Outdoor LED Display Board',
    category: 'signage',
    categoryLabel: 'Signage & LED Boards',
    format: 'LED Display Board',
    location: 'Hyderabad, Telangana',
    image: 'https://5.imimg.com/data5/SELLER/Default/2023/3/DB/RF/AI/49690461/led-display-board-1000x1000.jpeg',
    productSlug: 'led-display-board',
    description: 'Wall-mounted programmable LED display board built with weather-sealed cabinets for outdoor commercial buildings.'
  },
  {
    id: 'port-15',
    title: 'Weatherproof Metal & Flute No Parking Sign Boards',
    category: 'signage',
    categoryLabel: 'Signage & LED Boards',
    format: 'Durable No Parking Sign Board',
    location: 'Residential & Commercial Societies, Hyderabad',
    image: 'https://5.imimg.com/data5/SELLER/Default/2025/7/528573713/NX/OE/UU/49690461/no-parking-sign-board-1000x1000.jpg',
    productSlug: 'durable-no-parking-sign-board',
    description: 'High-volume custom branded No Parking sign boards combining neighborhood utility with hyperlocal brand recall.'
  },
  {
    id: 'port-16',
    title: 'Multi-Page Corporate Brochure & Catalogue Printing',
    category: 'printing',
    categoryLabel: 'Commercial Printing',
    format: 'Brochure Printing Service',
    location: 'Hyderabad Production Facility',
    image: 'https://5.imimg.com/data5/SELLER/Default/2025/7/528525173/IH/HG/GD/49690461/brochure-printing-service-1000x1000.jpg',
    productSlug: 'brochure-printing-service',
    description: 'Crisp offset and digital brochure printing with matte and gloss lamination finishes on heavyweight art paper.'
  },
  {
    id: 'port-17',
    title: 'Corporate & Institutional PVC ID Card Production',
    category: 'printing',
    categoryLabel: 'Commercial Printing',
    format: 'I Card Printing Service',
    location: 'Hyderabad, Telangana',
    image: 'https://5.imimg.com/data5/SELLER/Default/2025/7/528549929/NU/FP/FQ/49690461/i-card-printing-service-1000x1000.jpg',
    productSlug: 'i-card-printing-service',
    description: 'High-definition digital ID card printing with custom lanyards and protective holders for offices and educational institutions.'
  },
  {
    id: 'port-18',
    title: 'High-Volume Marketing Flyers & Leaflets',
    category: 'printing',
    categoryLabel: 'Commercial Printing',
    format: 'Flyers Printing Service',
    location: 'Hyderabad, Telangana',
    image: 'https://5.imimg.com/data5/SELLER/Default/2023/3/296521893/XJ/JJ/HD/49690461/flyers-printing-service-1000x1000.jpg',
    productSlug: 'flyers-printing-service',
    description: 'Vibrant multi-color flyer and pamphlet production for mass distribution and retail launches.'
  },
  {
    id: 'port-19',
    title: 'Aerial Promotional Sky Balloon Installation',
    category: 'promotional',
    categoryLabel: 'Promotional Campaigns',
    format: 'Promotional Sky Balloon',
    location: 'Hyderabad Event Venue',
    image: 'https://5.imimg.com/data5/SELLER/Default/2025/7/528578838/EX/AA/FX/49690461/promotional-sky-balloon-1000x1000.jpg',
    productSlug: 'promotional-sky-balloon',
    description: 'Custom-branded giant helium/air sky balloon tethered for high-altitude landmark visibility during grand launches.'
  },
  {
    id: 'port-20',
    title: 'Outdoor Activation Canopy Tent Setup',
    category: 'promotional',
    categoryLabel: 'Promotional Campaigns',
    format: 'Promotional Canopy Tent',
    location: 'Hyderabad On-Ground Activation',
    image: 'https://5.imimg.com/data5/ANDROID/Default/2024/12/471819670/BU/QS/ZR/49690461/product-jpeg-1000x1000.jpg',
    productSlug: 'promotional-canopy-tent',
    description: 'Portable 6x6 ft weather-resistant promotional canopy tent with full custom fascia and wall graphics.'
  },
  {
    id: 'port-21',
    title: 'Retractable Roll-Up Standee Displays',
    category: 'promotional',
    categoryLabel: 'Promotional Campaigns',
    format: 'Roll Up Standee',
    location: 'Conferences & Retail Showrooms, Hyderabad',
    image: 'https://5.imimg.com/data5/SELLER/Default/2023/4/298464065/YO/GF/EW/49690461/roll-up-standee-1000x1000.jpg',
    productSlug: 'roll-up-standee',
    description: 'Sleek aluminum-base retractable banner standees designed for exhibitions, corporate lobbies, and point-of-sale promotions.'
  }
];
