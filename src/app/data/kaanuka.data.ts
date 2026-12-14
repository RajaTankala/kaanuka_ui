import {
  CompletedEvent,
  ContactDetails,
  FaqItem,
  ProcessStep,
  WeddingPackage,
  WeddingService,
} from '../models/kaanuka.models';

export const KAANUKA_CONTACT: ContactDetails = {
  brandName: 'Kaanuka',
  tagline: 'Bespoke Marriage Events & Sacred Celebration Design',
  establishedYear: 2018,
  phonePrimary: '+91 98480 42190',
  phoneSecondary: '+91 91210 77845',
  whatsappDisplay: '+91 98480 42190',
  whatsappHref: 'https://wa.me/919848042190?text=Namaste%20Kaanuka%20Team%2C%20we%20would%20like%20to%20plan%20our%20marriage%20events.',
  email: 'celebrations@kaanukaevents.com',
  instagram: '@kaanuka.events',
  officeTitle: 'Kaanuka Experience Studio',
  addressLine1: 'Plot 42, Jubilee Enclave, Road No. 36',
  addressLine2: 'Jubilee Hills, Near Kavuri Hills Arch',
  cityStatePin: 'Hyderabad, Telangana 500033',
  consultationHours: 'Tuesday – Sunday: 10:30 AM to 7:30 PM (Private evening consultations by appointment)',
  serviceAreas: [
    'Hyderabad & Secunderabad',
    'Vijayawada & Amaravati',
    'Visakhapatnam',
    'Tirupati & Nellore',
    'Bengaluru & Mysuru',
    'Destination Palace & Coastal Weddings across India',
  ],
};

export const KAANUKA_STATS = [
  { value: '140+', label: 'Marriages Orchestrated' },
  { value: '480+', label: 'Ceremonies Styled & Managed' },
  { value: '98%', label: 'On-Time Muhurtham Precision' },
  { value: '45+', label: 'Trusted Master Vendors' },
];

export const KAANUKA_SERVICES: WeddingService[] = [
  {
    id: 'mandap-decor',
    title: 'Mandapam & Sacred Stage Architecture',
    subtitle: 'Traditional heritage woodwork, temple florals & bespoke sets',
    category: 'Design & Decor',
    description:
      'We design and build custom wedding mandapams tailored to your rituals—whether a carved teakwood heritage pavilion, a fragrant jasmine-and-marigold courtyard, or a grand indoor reception stage.',
    whatWeDo: [
      'Custom 3D mandapam & reception stage blueprints before fabrication',
      'Fresh flower styling using Madurai mogra, roses, lotus, orchids & mango torans',
      'Authentic brass kuthuvilakku lamps, bells, sacred homam seating & aisle runners',
      'Bridal & groom floral entry canopies (Phoolon Ki Chadar) with cold-spark cues',
    ],
    imageUrl: 'images/mandap-hero.jpg',
    highlightMetric: '100% Custom Built Sets',
  },
  {
    id: 'haldi-mehendi',
    title: 'Haldi, Mehendi & Pelli Choopulu Styling',
    subtitle: 'Sunlit courtyard themes, interactive stations & folk artistry',
    category: 'Pre-Wedding Rituals',
    description:
      'Vibrant, joyful daytime setups crafted for natural photography—pairing marigold curtains, hammered brass urlis, shaded cane lounges, and artisan mehendi corners.',
    whatWeDo: [
      'Thematic floral backdrops, tassel canopies & pastel-to-marigold color palettes',
      'Artisan mehendi artists, bangle bars, floral jewelry & lacquered return favors',
      'Curated folk dhol, nadaswaram & acoustic daytime welcome music',
      'Cooling mist fans, shaded canopies & summer hydration stations for guests',
    ],
    imageUrl: 'images/haldi-mehendi.jpg',
    highlightMetric: 'Daylight Photo Ready',
  },
  {
    id: 'sangeet-production',
    title: 'Sangeet Night & Reception Production',
    subtitle: 'Concert-grade lighting, trussing, sound & dance floor design',
    category: 'Evening Galas',
    description:
      'High-energy evening celebrations engineered with theatrical lighting, custom monogrammed dance floors, LED stage visuals, and seamless family performance cueing.',
    whatWeDo: [
      'Custom stage backdrops with fairy-light curtains, mirror panels & chandelier rigs',
      'Line-array sound systems, DMX ambient lighting & DJ / live band hospitality',
      'Family dance rehearsal scheduling, audio mixing & backstage stage-calling',
      'VIP lounge clusters, candlelit cocktail tables & dramatic couple grand entry',
    ],
    imageUrl: 'images/sangeet-night.jpg',
    highlightMetric: 'Full AV & Stage Cueing',
  },
  {
    id: 'catering-feast',
    title: 'Traditional Feast & Culinary Curation',
    subtitle: 'Authentic banana-leaf Sadya, regional banquets & live counters',
    category: 'Culinary & Dining',
    description:
      'Food is the heart of every Indian marriage. We partner with master culinary teams to choreograph multi-course traditional sit-down feasts, silver thali service, and late-night chaat bazaars.',
    whatWeDo: [
      'Menu architecture across Andhra, Telangana, South Indian, North Indian & global cuisines',
      'Dedicated banana-leaf & silver-plate pankti dining pavilion setup with brassware',
      'Chef tastings, hygiene audits, dietary allergen labeling & Jain/vegan counters',
      'Real-time batch timing so every guest receives piping-hot service after Muhurtham',
    ],
    imageUrl: 'images/wedding-feast.jpg',
    highlightMetric: 'Curated Multi-Region Menus',
  },
  {
    id: 'hospitality-logistics',
    title: 'Guest Hospitality, RSVP & Logistics',
    subtitle: 'Airport pickups, welcome hampers, rooming & concierge desks',
    category: 'Guest Experience',
    description:
      'Your families stay present in the rituals while our hospitality captains handle every guest touchpoint—from save-the-date RSVP tracking to late-night departure hampers.',
    whatWeDo: [
      'Digital & WhatsApp RSVP tracking, flight/train manifests & fleet dispatch',
      'Hotel block management, check-in welcome desks & handcrafted Kaanuka hampers',
      'Bilingual floor managers assigned specifically to bride and groom parents',
      'Elderly wheelchair assistance, valet coordination & VIP security routing',
    ],
    imageUrl: 'images/bridal-walkway.jpg',
    highlightMetric: '24/7 Hospitality Desk',
  },
  {
    id: 'rituals-photo-vendors',
    title: 'Ritual Coordination, Photography & Trousseau',
    subtitle: 'Priest kits, auspicious timing, candid cinema & gift curation',
    category: 'End-to-End Orchestration',
    description:
      'Every sacred detail verified days ahead—from brass puja samagri checklists and pandit coordination to lighting sync with your photography and cinema team.',
    whatWeDo: [
      'Complete Muhurtham ritual checklist: garlands, coconuts, turmeric, silk trays & kalashams',
      'Photography & drone timeline alignment so key rituals never miss golden lighting',
      'Curated Kaanuka return gifts (thamboolam bags, brass keepsakes, artisan sweets)',
      'Master run-sheet distributed to families, priests, caterers, and decorators',
    ],
    imageUrl: 'images/bridal-walkway.jpg',
    highlightMetric: 'Minute-by-Minute Run Sheet',
  },
];

export const KAANUKA_COMPLETED_EVENTS: CompletedEvent[] = [
  {
    id: 'evt-ananya-karthik',
    slug: 'ananya-karthik-heritage-wedding',
    title: 'Ananya & Karthik — Royal Twilight Muhurtham',
    coupleNames: 'Ananya & Karthik',
    category: 'Muhurtham & Mandap',
    celebrationSpan: '3-Day Heritage Wedding',
    dateLabel: 'November 2026',
    venue: 'Taj Falaknuma Courtyard & Pavilion',
    city: 'Hyderabad',
    guestCount: 650,
    decorTheme: 'Carved Teakwood, Madurai Jasmine & Antique Brass',
    summary:
      'A three-day celebration uniting coastal Andhra traditions with royal Deccan hospitality. Kaanuka designed a 36-foot carved wooden mandapam draped in fresh jasmine, coordinated 650 guest stays, and choreographed a candlelit twilight Muhurtham.',
    coverImage: 'images/mandap-hero.jpg',
    servicesDelivered: [
      '3D Mandapam Architecture & Fresh Floral Engineering',
      'Airport Fleet & 220-Room Hotel Concierge Desk',
      'Nadaswaram Ensemble & Ritual Samagri Management',
      'Banana-Leaf Traditional Sit-Down Wedding Feast',
      'Sparkler Bridal Entry & Candlelit Reception Gala',
    ],
    executionBreakdown: [
      {
        area: 'Mandapam & Floral Styling',
        details:
          'Hand-carved teak pillars wrapped in 400 kg of Madurai mogra, crimson Dutch roses, and suspended temple brass bells lit by warm pin-spots.',
      },
      {
        area: 'Guest Hospitality & Logistics',
        details:
          'Dedicated 14-person hospitality desk managing 180 outstation arrivals, custom brass Kaanuka welcome hampers, and valet marshaling.',
      },
      {
        area: 'Dining & Feast Operations',
        details:
          'Two synchronized pankti dining halls serving 650 guests a 24-item traditional feast on fresh banana leaves over polished silver platters.',
      },
      {
        area: 'Ceremony Timing & Sound',
        details:
          'Acoustic-balanced priest microphones paired with live nadaswaram cues so every mantra resonated clearly without echo.',
      },
    ],
    gallery: [
      {
        id: 'ph-ak-1',
        src: 'images/mandap-hero.jpg',
        title: 'Twilight Carved Teakwood Mandapam',
        ceremony: 'Muhurtham & Mandap',
        eventTitle: 'Ananya & Karthik — Royal Twilight Muhurtham',
        eventSlug: 'ananya-karthik-heritage-wedding',
        venue: 'Taj Falaknuma Courtyard, Hyderabad',
        description: 'Custom carved wooden mandapam adorned with jasmine garlands, brass bells, and crystal chandeliers.',
      },
      {
        id: 'ph-ak-2',
        src: 'images/bridal-walkway.jpg',
        title: 'Mogra Archway & Sparkler Bridal Entry',
        ceremony: 'Muhurtham & Mandap',
        eventTitle: 'Ananya & Karthik — Royal Twilight Muhurtham',
        eventSlug: 'ananya-karthik-heritage-wedding',
        venue: 'Taj Falaknuma Courtyard, Hyderabad',
        description: 'Stone aisle lined with glowing brass diyas, rose petals, and cold-sparkler fountains for the bridal procession.',
      },
      {
        id: 'ph-ak-3',
        src: 'images/wedding-feast.jpg',
        title: 'Traditional Silver & Banana-Leaf Pankti',
        ceremony: 'Hospitality & Feast',
        eventTitle: 'Ananya & Karthik — Royal Twilight Muhurtham',
        eventSlug: 'ananya-karthik-heritage-wedding',
        venue: 'Taj Falaknuma Courtyard, Hyderabad',
        description: 'Polished silver dining service with jasmine table runners and warm hanging lanterns.',
      },
    ],
    clientQuote:
      'Our families actually enjoyed every ritual without checking their watches once. Kaanuka handled 650 guests and three days of ceremonies with extraordinary grace.',
    clientAuthor: 'Raghavendra & Padma Rao (Parents of the Bride)',
  },
  {
    id: 'evt-meera-siddharth',
    slug: 'meera-siddharth-haldi-garden',
    title: 'Meera & Siddharth — Sunlit Marigold Haldi & Mehendi',
    coupleNames: 'Meera & Siddharth',
    category: 'Haldi & Mehendi',
    celebrationSpan: '2-Day Garden Celebration',
    dateLabel: 'October 2026',
    venue: 'N-Convention Heritage Lawns',
    city: 'Hyderabad',
    guestCount: 320,
    decorTheme: 'Sunburst Marigold Canopies, Hammered Brass & Cane',
    summary:
      'Designed as an airy garden carnival bathed in morning sunlight, Kaanuka transformed an open lawn with cascading marigold curtains, brass petal urlis, pastel cane seating, and live bangle-making counters.',
    coverImage: 'images/haldi-mehendi.jpg',
    servicesDelivered: [
      'Outdoor Floral Canopy & Brass Urli Styling',
      'Artisan Mehendi Lounge & Lacquer Bangle Bar',
      'Dhol Players & Acoustic Courtyard Sound',
      'Summer Cooler Bar & Live Chaat Counters',
      'Custom Floral Jewelry & Guest Sun-Hats',
    ],
    executionBreakdown: [
      {
        area: 'Courtyard Canopy Design',
        details:
          'Overhead bamboo-and-marigold grid casting soft dappled shade across cane lounges, embroidered bolsters, and brass ritual bowls.',
      },
      {
        area: 'Interactive Guest Stations',
        details:
          'Six senior Rajasthani mehendi artists, a custom fresh-mogra hair adornment corner, and curated organic turmeric & sandalwood bowls.',
      },
      {
        area: 'Audio & Photography Sync',
        details:
          'Unobtrusive speaker placement hidden inside planters and midday light diffusers positioned around the couple haldi seating.',
      },
    ],
    gallery: [
      {
        id: 'ph-ms-1',
        src: 'images/haldi-mehendi.jpg',
        title: 'Marigold Cascade Courtyard',
        ceremony: 'Haldi & Mehendi',
        eventTitle: 'Meera & Siddharth — Sunlit Marigold Haldi & Mehendi',
        eventSlug: 'meera-siddharth-haldi-garden',
        venue: 'N-Convention Heritage Lawns, Hyderabad',
        description: 'Yellow and orange marigold garlands framing hammered brass urli bowls and woven cane seating.',
      },
    ],
    clientQuote:
      'Every photograph looked like a magazine spread! Guests are still talking about the brass urli setup and the fresh mogra bar.',
    clientAuthor: 'Meera & Siddharth',
  },
  {
    id: 'evt-divya-arjun',
    slug: 'divya-arjun-sangeet-gala',
    title: 'Divya & Arjun — Mirror & Fairy-Light Sangeet Night',
    coupleNames: 'Divya & Arjun',
    category: 'Sangeet Night',
    celebrationSpan: 'Sangeet & Cocktail Evening',
    dateLabel: 'September 2026',
    venue: 'HICC Novotel Grand Ballroom',
    city: 'Hyderabad',
    guestCount: 520,
    decorTheme: 'Burnished Gold Geometry, Burgundy Florals & Amber Light',
    summary:
      'A high-glamour musical evening featuring a 48-foot geometric gold-and-mirror stage, cascading warm fairy light curtains, 14 choreographed family performances, and concert-grade audio-visual cueing.',
    coverImage: 'images/sangeet-night.jpg',
    servicesDelivered: [
      'Geometric Gold-Mirror Stage & Monogram Dance Floor',
      'Concert Lighting Design & Live Band Audio Engineering',
      '14 Family Performance Rehearsals & Backstage Show-Calling',
      'Velvet VIP Lounge Clusters & Cocktail Hospitality',
    ],
    executionBreakdown: [
      {
        area: 'Stage & Lighting Architecture',
        details:
          'Custom gold-brushed structural arches paired with warm 2700K fairy-light backdrops and glossy black-and-gold dance floor.',
      },
      {
        area: 'Show Direction & Rehearsals',
        details:
          'Two days of pre-event audio track mastering, cue sheets for 14 family acts, and wireless mic handoffs with zero dead air.',
      },
      {
        area: 'Lounge & Bar Styling',
        details:
          'Burgundy velvet lounge pods, brass cocktail lamps, and synchronized gourmet hors d’oeuvres service between acts.',
      },
    ],
    gallery: [
      {
        id: 'ph-da-1',
        src: 'images/sangeet-night.jpg',
        title: 'Gold & Mirror Sangeet Ballroom',
        ceremony: 'Sangeet Night',
        eventTitle: 'Divya & Arjun — Mirror & Fairy-Light Sangeet Night',
        eventSlug: 'divya-arjun-sangeet-gala',
        venue: 'HICC Novotel Grand Ballroom, Hyderabad',
        description: 'Warm amber stage lighting, cascading fairy light curtains, and glossy monogrammed dance floor.',
      },
    ],
    clientQuote:
      'Not a single audio glitch across 14 family dances and a live band. The ballroom glowed like gold the moment we walked in.',
    clientAuthor: 'Divya & Arjun',
  },
  {
    id: 'evt-lakshmi-pranav',
    slug: 'lakshmi-pranav-royal-reception',
    title: 'Lakshmi & Pranav — Ivory & Crystal Reception Banquet',
    coupleNames: 'Lakshmi & Pranav',
    category: 'Reception Gala',
    celebrationSpan: 'Evening Grand Reception',
    dateLabel: 'August 2026',
    venue: 'ITC Kohenur Grand Durbar',
    city: 'Hyderabad',
    guestCount: 780,
    decorTheme: 'Ivory Silk Drapery, White Orchids & Candlelight',
    summary:
      'An understated, opulent evening reception designed around soaring ivory ceiling drapes, crystal floral towers, live string quartet music, and seamless photo-stage crowd flow for nearly 800 guests.',
    coverImage: 'images/reception-gala.jpg',
    servicesDelivered: [
      'Grand Ballroom Ceiling Drapery & Chandelier Rigging',
      '28 Candlelit Banquet Tables with Orchid Centerpieces',
      'VIP Stage Queue Management & Seating Escort Cards',
      'Multi-Cuisine Royal Banquet & Artisan Dessert Bar',
    ],
    executionBreakdown: [
      {
        area: 'Floral & Table Architecture',
        details:
          'Alternating tall crystal stands of phalaenopsis orchids and blush garden roses with low pillar candle clusters across 28 banquet tables.',
      },
      {
        area: 'Guest Greeting & Stage Flow',
        details:
          'Dedicated stage hospitality hosts guiding elders and VIPs smoothly so couple photo lines moved effortlessly without crowding.',
      },
    ],
    gallery: [
      {
        id: 'ph-lp-1',
        src: 'images/reception-gala.jpg',
        title: 'Candlelit Ivory Silk Banquet Hall',
        ceremony: 'Reception Gala',
        eventTitle: 'Lakshmi & Pranav — Ivory & Crystal Reception Banquet',
        eventSlug: 'lakshmi-pranav-royal-reception',
        venue: 'ITC Kohenur Grand Durbar, Hyderabad',
        description: 'Ivory silk tables, tall orchid centerpieces, glowing pillar candles, and pleated ceiling drapery.',
      },
    ],
    clientQuote:
      'With 780 guests, our biggest worry was crowding and food lines. Kaanuka made the entire evening feel calm, intimate, and effortless.',
    clientAuthor: 'Pranav Varma',
  },
  {
    id: 'evt-shruti-rohan',
    slug: 'shruti-rohan-temple-muhurtham',
    title: 'Shruti & Rohan — Sacred Morning Temple Courtyard Wedding',
    coupleNames: 'Shruti & Rohan',
    category: 'Muhurtham & Mandap',
    celebrationSpan: 'Morning Muhurtham & Traditional Feast',
    dateLabel: 'July 2026',
    venue: 'Sri Krishna Heritage Mandapam',
    city: 'Vijayawada',
    guestCount: 420,
    decorTheme: 'Temple Stone Pillars, Banana Leaves & Silk Torans',
    summary:
      'An authentic morning Telugu & Tamil fusion wedding honoring temple traditions—featuring fresh plantain trunks, woven coconut frond arches, silk backdrop panels, and a classic morning tiffin & afternoon pankti feast.',
    coverImage: 'images/wedding-feast.jpg',
    servicesDelivered: [
      'Traditional Temple Pillar & Banana-Stem Mandap Styling',
      'Complete Vedic Ritual Samagri & Priest Coordination',
      'Morning Filter Coffee & Traditional Tiffin Bar',
      'Handwoven Thamboolam Gift Bags for 420 Guests',
    ],
    executionBreakdown: [
      {
        area: 'Heritage Temple Styling',
        details:
          'Stone courtyard pillars dressed with fresh plantain trees, mango-leaf torans, crimson-and-gold marigold garlands, and tall brass kuthuvilakku lamps.',
      },
      {
        area: 'Ritual & Thamboolam Management',
        details:
          'Every homam ingredient, silver kalasham, and silk garland staged 90 minutes before sunrise; 420 woven jute thamboolam bags distributed cleanly at exit.',
      },
    ],
    gallery: [
      {
        id: 'ph-sr-1',
        src: 'images/wedding-feast.jpg',
        title: 'Sunlit Temple Courtyard Mandapam',
        ceremony: 'Muhurtham & Mandap',
        eventTitle: 'Shruti & Rohan — Sacred Morning Temple Courtyard Wedding',
        eventSlug: 'shruti-rohan-temple-muhurtham',
        venue: 'Sri Krishna Heritage Mandapam, Vijayawada',
        description: 'Carved stone pillars, banana leaves, bright floral torans, and traditional brass lamps in morning light.',
      },
    ],
    clientQuote:
      'Pure, soulful, and deeply traditional. Our elders were moved to tears seeing how respectfully Kaanuka handled every Vedic ritual.',
    clientAuthor: 'Shruti & Rohan',
  },
  {
    id: 'evt-kavya-nikhil',
    slug: 'kavya-nikhil-engagement-lounge',
    title: 'Kavya & Nikhil — Pastel Crescent Engagement Soiree',
    coupleNames: 'Kavya & Nikhil',
    category: 'Engagement',
    celebrationSpan: 'Afternoon Engagement & Ring Exchange',
    dateLabel: 'June 2026',
    venue: 'The Park Hyatt Conservatory',
    city: 'Hyderabad',
    guestCount: 180,
    decorTheme: 'Peach Roses, Baby’s Breath & Champagne Brass',
    summary:
      'An intimate afternoon ring exchange and Pelli Choopulu celebration styled in soft blush, peach, and antique brass—complete with personalized monogrammed gift trays and acoustic live sitar-violin fusion.',
    coverImage: 'images/bridal-walkway.jpg',
    servicesDelivered: [
      'Crescent Floral Arch & Velvet Couple Sofa Styling',
      'Decorated Engagement Lagna Patrika & Gift Trays',
      'Acoustic Sitar & Violin Instrumental Duo',
      'High-Tea Gourmet Service & Keepsake Photo Polaroids',
    ],
    executionBreakdown: [
      {
        area: 'Floral Crescent Stage',
        details:
          'Asymmetric crescent arch layered with peach garden roses, baby’s breath clouds, and sunlit sheer ivory drapes.',
      },
      {
        area: 'Gift Tray & Lagna Patrika Styling',
        details:
          '18 custom velvet-and-brass trousseau trays wrapped with matching floral tags for formal family gift exchange.',
      },
    ],
    gallery: [
      {
        id: 'ph-kn-1',
        src: 'images/bridal-walkway.jpg',
        title: 'Pastel Crescent Engagement Lounge',
        ceremony: 'Engagement',
        eventTitle: 'Kavya & Nikhil — Pastel Crescent Engagement Soiree',
        eventSlug: 'kavya-nikhil-engagement-lounge',
        venue: 'The Park Hyatt Conservatory, Hyderabad',
        description: 'Crescent floral arch of peach roses and baby’s breath framing velvet couple seating.',
      },
    ],
    clientQuote:
      'Kaanuka turned our 180-guest engagement into a dreamy afternoon celebration. We booked them for our full wedding the very next morning!',
    clientAuthor: 'Kavya & Nikhil',
  },
];

export const KAANUKA_PACKAGES: WeddingPackage[] = [
  {
    id: 'pkg-signature-day',
    name: 'Signature Ceremony',
    tagline: 'Single-day ceremony styling & on-site orchestration',
    idealFor: 'Engagements, Standalone Receptions, or Morning Muhurthams (150–500 guests)',
    ceremoniesIncluded: ['1 Major Ceremony', 'Pre-event Site Walk', 'Full Day Execution'],
    deliverables: [
      'Bespoke floral & stage decor concept with moodboards',
      'Master event timeline & vendor coordination 3 weeks prior',
      '4 on-site Kaanuka coordinators including ceremony stage captain',
      'Sound, lighting & couple entry cueing',
      'Ritual samagri & family coordination desk',
    ],
  },
  {
    id: 'pkg-royal-kaanuka',
    name: 'Kaanuka Royal Complete',
    tagline: 'End-to-end multi-day marriage planning, design & hospitality',
    idealFor: 'Complete 2 to 3-Day Weddings (Haldi, Mehendi, Sangeet, Muhurtham & Reception)',
    ceremoniesIncluded: ['Haldi & Mehendi', 'Sangeet Night', 'Muhurtham', 'Grand Reception'],
    deliverables: [
      'Full 3D architectural decor design across all ceremonies',
      'Complete vendor sourcing, contract negotiation & budget tracker',
      'Dedicated Guest RSVP, airport transfers & hotel concierge team',
      'Culinary tasting, menu curation & banana-leaf / banquet supervision',
      '10+ specialist event managers, show-caller & parent shadow captains',
      'Curated Kaanuka welcome hampers & thamboolam return gifts',
    ],
    featured: true,
  },
  {
    id: 'pkg-destination',
    name: 'Destination Heritage',
    tagline: 'Turnkey palace, resort & coastal marriage production',
    idealFor: 'Destination weddings across Hyderabad, Udaipur, Goa, Vizag, Bengaluru & Tirupati',
    ceremoniesIncluded: ['3–4 Day Itinerary', 'Travel & Resort Buyouts', 'All Rituals'],
    deliverables: [
      'Venue scouting, resort room-block negotiation & full property branding',
      'Charter / fleet transport logistics & multi-city flight manifests',
      'Custom artist booking (live bands, folk ensembles, dhol, classical fusion)',
      '24/7 hospitality lounge, midnight snack carts & departure gift logistics',
      'Complete production crew travel, warehousing & on-site fabrication',
    ],
  },
];

export const KAANUKA_PROCESS: ProcessStep[] = [
  {
    stepNumber: '01',
    title: 'Discovery & Auspicious Blueprint',
    timeline: 'Months 4–6 Before',
    description:
      'We sit with both families to understand your traditions, guest count, venue shortlist, budget guardrails, and exact Muhurtham calendar.',
    outputs: ['Ceremony Map', 'Budget Allocation Plan', 'Venue Shortlist'],
  },
  {
    stepNumber: '02',
    title: '3D Design & Culinary Curation',
    timeline: 'Months 2–4 Before',
    description:
      'Our creative studio produces custom 3D renders for every mandap and stage, locks floral palettes, and leads private menu tastings.',
    outputs: ['3D Mandap Renders', 'Floral & Fabric Swatches', 'Approved Menu'],
  },
  {
    stepNumber: '03',
    title: 'Logistics, RSVPs & Rehearsals',
    timeline: 'Weeks 2–6 Before',
    description:
      'We launch guest RSVP tracking, finalize hotel rooming & transport fleets, verify priest samagri lists, and cue Sangeet performances.',
    outputs: ['Master Run-Sheet', 'Guest Rooming Matrix', 'Audio/Light Cues'],
  },
  {
    stepNumber: '04',
    title: 'White-Glove Execution',
    timeline: 'Event Days',
    description:
      'Our production crew builds overnight, quality-checks every petal and lamp, and guides families smoothly through every sacred moment.',
    outputs: ['24/7 Command Desk', 'On-Time Muhurtham', 'Stress-Free Families'],
  },
];

export const KAANUKA_FAQS: FaqItem[] = [
  {
    question: 'What does "Kaanuka" handle for a marriage event?',
    answer:
      'Kaanuka handles end-to-end marriage execution: venue styling & 3D mandapam construction, fresh floral design, Sangeet stage/audio/lighting, traditional & modern catering coordination, guest RSVP & airport/hotel hospitality, priest ritual checklists, photography timelines, and curated return gifts (thamboolam).',
  },
  {
    question: 'Can we book Kaanuka only for decor and stage setup, or full planning?',
    answer:
      'Both options are available. You can engage us for our full multi-day "Kaanuka Royal Complete" planning & hospitality package, or choose our "Signature Ceremony" design and production package for specific ceremonies like Haldi, Muhurtham, or Reception.',
  },
  {
    question: 'Do you coordinate both South Indian and North Indian / fusion wedding rituals?',
    answer:
      'Yes. Our team regularly orchestrates Telugu, Tamil, Kannada, Malayali, North Indian, and cross-cultural fusion weddings—ensuring every regional ritual, timing, and culinary tradition is honored authentically.',
  },
  {
    question: 'How early should we contact Kaanuka to lock our wedding dates?',
    answer:
      'Peak Muhurtham dates fill 4 to 8 months ahead, especially for custom mandapam fabrication. However, we also accommodate fast-track timelines (4–8 weeks) when venues are already confirmed.',
  },
  {
    question: 'Can we add our own newly completed events or photos to the showcase?',
    answer:
      'Yes! In the Completed Events & Photo Gallery sections on this website, you can view all our stored event photography and even add new event entries or upload photos directly from your device to preview them in the showcase.',
  },
];
