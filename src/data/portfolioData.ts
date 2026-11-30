export interface Persona {
  name: string;
  need: string;
}

export interface PrototypeStep {
  label: string;
  detail: string;
}

export interface CaseStudy {
  overview: string;
  problem: string;
  research: string;
  personas: Persona[];
  ia: string[];
  userFlow: string[];
  wireframeNotes: string;
  prototypeSteps: PrototypeStep[];
  outcomes: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  featured: boolean;
  name: string;
  tagline: string;
  category: string;
  role: string;
  tools: string;
  summary: string;
  accentColor: string;
  previewTheme: 'fixmate' | 'tradepay' | 'homequest' | 'medislot' | 'craveco';
  caseStudy: CaseStudy;
}

export interface ProcessStep {
  num: string;
  title: string;
  desc: string;
}

export interface SkillItem {
  name: string;
  category: 'product' | 'visual';
  tag: string;
}

export type ShowcaseShape = 'torusKnot' | 'icosahedron' | 'capsuleRing' | 'gyro';

export interface Showcase3DItem {
  id: string;
  title: string;
  category: string;
  description: string;
  shape: ShowcaseShape;
  accent: string;
}

export interface TimelineEntry {
  period: string;
  verified: boolean;
  title: string;
  org: string;
  desc: string;
}

export interface PortfolioData {
  profile: {
    name: string;
    title: string;
    location: string;
    availability: string;
    email: string;
    portraitUrl: string;
    cvUrl: string;
    socials: { label: string; url: string }[];
  };
  projects: ProjectItem[];
  process: ProcessStep[];
  skills: SkillItem[];
  showcase3d: Showcase3DItem[];
  experience: {
    work: TimelineEntry[];
    education: TimelineEntry[];
  };
}

/**
 * =========================================================================
 * PORTFOLIO CONFIGURATION & DATA
 * Edit this single object to update Matthew Yemi's portrait, contact links,
 * CV URL, case studies, 3D showcase items, and verified experience entries.
 * =========================================================================
 */
export const PORTFOLIO_DATA: PortfolioData = {
  profile: {
    name: 'Matthew Yemi',
    title: 'Product Designer · UI/UX Designer · 3D Designer',
    location: 'Based in Nigeria',
    availability: 'Open to Remote & International Opportunities',
    email: 'hello@matthewyemi.design', // Replace with Matthew's direct email
    portraitUrl: '/src/assets/images/matthew_yemi_portrait_1796039123553.jpg',
    cvUrl: '', // Add PDF path or URL when ready to enable direct download
    socials: [
      { label: 'LinkedIn', url: 'https://linkedin.com/in/your-handle' },
      { label: 'Behance', url: 'https://behance.net/your-handle' },
      { label: 'Dribbble', url: 'https://dribbble.com/your-handle' },
    ],
  },

  projects: [
    {
      id: 'fixmate',
      index: '01',
      featured: true,
      name: 'Fixmate',
      tagline: 'Home Services Marketplace',
      category: 'Marketplace · Mobile & Web Product',
      role: 'Lead Product Designer',
      tools: 'Figma, FigJam, Spline',
      summary:
        'A trusted on-demand home maintenance platform connecting homeowners with vetted technicians through transparent pricing, real-time scheduling, and milestone-based escrow.',
      accentColor: '#B8FF3B',
      previewTheme: 'fixmate',
      caseStudy: {
        overview:
          'Fixmate streamlines how busy households discover, book, and pay verified artisans—from electricians and plumbers to HVAC specialists—within a single guided experience.',
        problem:
          'Homeowners often rely on unverified word-of-mouth referrals, face opaque pricing quotes, and lack accountability once work begins. Conversely, skilled technicians struggle with inconsistent lead quality and payment disputes.',
        research:
          'Conducted exploratory interviews with homeowners and independent artisans alongside competitive audits of regional service directories. Findings highlighted trust verification, upfront scope estimation, and live arrival tracking as the primary drivers of confidence.',
        personas: [
          {
            name: 'Tunde Adebayo · Homeowner',
            need: 'Wants vetted professionals with clear upfront call-out fees and punctual arrival windows.',
          },
          {
            name: 'Chinedu Okeke · Master Electrician',
            need: 'Needs structured job briefs with photos beforehand and guaranteed payout upon sign-off.',
          },
        ],
        ia: [
          'Home Discovery → Service Categories → Issue Diagnostics → Provider Match → Escrow Booking → Live Job Tracker → Sign-off & Review',
        ],
        userFlow: [
          'Select Category',
          'Upload Issue Photo',
          'Compare Verified Pros',
          'Lock Escrow Fee',
          'Track Arrival',
          'Approve & Rate',
        ],
        wireframeNotes:
          'Low-fidelity explorations tested single-page booking against a 4-step progressive diagnostic flow. Progressive disclosure reduced cognitive load when specifying repair urgency.',
        prototypeSteps: [
          {
            label: '01 · Issue Capture',
            detail:
              'Users attach quick photos and choose urgency tags so artisans quote accurately before dispatch.',
          },
          {
            label: '02 · Verified Match',
            detail:
              'Side-by-side cards surface badge verification, specialization, and distance without visual clutter.',
          },
          {
            label: '03 · Live Tracking & Sign-off',
            detail:
              'Real-time status timeline with pin-protected completion codes before escrow release.',
          },
        ],
        outcomes:
          'Delivered a unified design system covering both customer and technician apps, clarifying booking transparency and establishing clear accountability checkpoints from request to completion.',
      },
    },
    {
      id: 'tradepay',
      index: '02',
      featured: false,
      name: 'TradePay',
      tagline: 'Fintech & Trading Payment Platform',
      category: 'Fintech · Cross-Border Payments',
      role: 'Product & UI/UX Designer',
      tools: 'Figma, Prototyping, Design Systems',
      summary:
        'A high-clarity financial workspace engineered for active traders and merchants to fund accounts, track multi-currency settlement, and manage risk effortlessly.',
      accentColor: '#63E6BE',
      previewTheme: 'tradepay',
      caseStudy: {
        overview:
          'TradePay consolidates multi-currency wallet management, instant trade funding, and transparent FX conversion into a dark-mode-first fintech interface.',
        problem:
          'Traders switching between payment processors and trading terminals experience settlement delays, hidden conversion spreads, and cluttered dashboards that increase costly input errors.',
        research:
          'Mapped friction points across multi-currency checkout flows and observed how active traders verify exchange rates and transaction hashes under time pressure.',
        personas: [
          {
            name: 'Seyi Ogunleye · Independent FX & Commodities Trader',
            need: 'Requires instant rate previews, zero-ambiguity fee breakdowns, and rapid deposit confirmations.',
          },
          {
            name: 'Amara Nwosu · Cross-Border Merchant',
            need: 'Needs batch payout tracking and downloadable settlement statements.',
          },
        ],
        ia: [
          'Portfolio Overview → Multi-Currency Wallets → Instant Convert → Deposit/Withdraw Rails → Audit Ledger',
        ],
        userFlow: [
          'Select Source Wallet',
          'Preview Live Rate & Fee',
          'Biometric / 2FA Confirm',
          'Instant Settlement Receipt',
        ],
        wireframeNotes:
          'Focused on strict numerical hierarchy (tabular numerals), persistent fee summaries, and irreversible-action confirmation drawers.',
        prototypeSteps: [
          {
            label: '01 · Wallet Switcher',
            detail:
              'Instant switching between NGN, USD, GBP, and settlement balances with tabular alignment.',
          },
          {
            label: '02 · Transparent FX Rail',
            detail:
              'Locked rate countdown timer showing exact net amount before authorization.',
          },
          {
            label: '03 · Audit Ledger',
            detail:
              'Filterable transaction drawer with instant receipt export and status clarity.',
          },
        ],
        outcomes:
          'Produced a modular fintech component library with accessible contrast ratios, error-prevention guardrails, and clear transaction states.',
      },
    },
    {
      id: 'homequest',
      index: '03',
      featured: false,
      name: 'HomeQuest',
      tagline: 'Real Estate Marketplace',
      category: 'PropTech · Web & Mobile Experience',
      role: 'UI/UX & 3D Spatial Designer',
      tools: 'Figma, Spline, Interaction Design',
      summary:
        'An immersive property discovery platform combining map-based neighborhood intelligence, verified listings, and interactive 3D floor previews.',
      accentColor: '#B8FF3B',
      previewTheme: 'homequest',
      caseStudy: {
        overview:
          'HomeQuest modernizes property hunting by uniting spatial neighborhood insights, verified agent scheduling, and clean visual comparisons.',
        problem:
          'Prospective renters and buyers waste hours sifting through duplicate listings, outdated availability, and flat photo galleries that fail to convey room scale.',
        research:
          'Evaluated property search behavior among urban professionals relocating across major cities, revealing frustration around hidden agency fees and unverified property status.',
        personas: [
          {
            name: 'Kemi Balogun · Young Professional',
            need: 'Wants commute-radius filters, transparent total move-in costs, and virtual previews before physical viewings.',
          },
          {
            name: 'David Mensah · Real Estate Advisor',
            need: 'Needs qualified tour bookings and clean listing verification workflows.',
          },
        ],
        ia: [
          'Explore Map → Smart Filters → Property Detail & 3D Tour → Total Cost Breakdown → Schedule Viewing',
        ],
        userFlow: [
          'Set Budget & Commute Zone',
          'Compare Shortlisted Homes',
          'Inspect 3D Layout',
          'Book Verified Tour',
        ],
        wireframeNotes:
          'Balanced a split-screen interactive map with scannable property cards and a sticky total-cost calculator.',
        prototypeSteps: [
          {
            label: '01 · Spatial Map Filters',
            detail:
              'Polygon and transit-time filtering paired with dynamic price pins.',
          },
          {
            label: '02 · 3D Room Context',
            detail:
              'Interactive spatial preview clarifying floor dimensions and natural light orientation.',
          },
          {
            label: '03 · Transparent Cost Sheet',
            detail:
              'Itemized annual rent, service charge, and caution fee breakdown.',
          },
        ],
        outcomes:
          'Established a calm, high-trust visual language that prioritizes spatial clarity and honest pricing transparency.',
      },
    },
    {
      id: 'medislot',
      index: '04',
      featured: false,
      name: 'MediSlot',
      tagline: 'Healthcare Appointment Booking',
      category: 'HealthTech · Patient & Clinic Portal',
      role: 'Product Designer',
      tools: 'Figma, User Research, Prototyping',
      summary:
        'A calm, accessible patient scheduling platform minimizing clinic wait-room friction with symptom triage, doctor availability, and digital visit reminders.',
      accentColor: '#74C0FC',
      previewTheme: 'medislot',
      caseStudy: {
        overview:
          'MediSlot connects patients with general practitioners and specialists through an approachable booking flow designed for stress-free healthcare access.',
        problem:
          'Patients frequently endure long phone queues or arrive at clinics unsure of wait times, while reception teams struggle with manual scheduling overlaps and missed appointments.',
        research:
          'Synthesized clinic front-desk workflows and patient accessibility needs—prioritizing legible typography, clear time-slot grouping, and low-anxiety color cues.',
        personas: [
          {
            name: 'Grace Etim · Working Parent',
            need: 'Needs quick pediatric slot booking and clear pre-visit preparation checklists.',
          },
          {
            name: 'Dr. Ibrahim Musa · Outpatient Physician',
            need: 'Requires balanced appointment buffers and concise patient visit reasons.',
          },
        ],
        ia: [
          'Specialty Search → Symptom Context → Doctor Profile → Slot Picker → Visit Confirmation & Reminders',
        ],
        userFlow: [
          'Choose Specialty or Symptom',
          'Select In-Person or Telehealth',
          'Pick Available Slot',
          'Receive Calendar & Checklist',
        ],
        wireframeNotes:
          'Tested larger touch targets and step-by-step confirmation screens tailored for both younger and older patient demographics.',
        prototypeSteps: [
          {
            label: '01 · Guided Triage',
            detail:
              'Plain-language specialty matching for patients unsure which specialist to book.',
          },
          {
            label: '02 · Time-of-Day Grouping',
            detail:
              'Morning, afternoon, and evening slot clusters that prevent calendar overwhelm.',
          },
          {
            label: '03 · Visit Readiness Card',
            detail:
              'Post-booking pass with clinic directions, doctor bio, and reschedule option.',
          },
        ],
        outcomes:
          'Created an inclusive healthcare interface grounded in high-legibility contrast, empathetic copywriting, and predictable navigation.',
      },
    },
    {
      id: 'craveco',
      index: '05',
      featured: false,
      name: 'Crave & Co',
      tagline: 'Fashion E-commerce Experience',
      category: 'E-Commerce · Editorial Storefront',
      role: 'UI/UX & 3D Visual Designer',
      tools: 'Figma, Spline, Visual Direction',
      summary:
        'An editorial-grade luxury streetwear and contemporary fashion storefront blending lookbook storytelling, tactile micro-interactions, and friction-free checkout.',
      accentColor: '#FFD43B',
      previewTheme: 'craveco',
      caseStudy: {
        overview:
          'Crave & Co reimagines online apparel shopping as a curated digital flagship—pairing editorial typography with effortless sizing guidance and rapid bag checkout.',
        problem:
          'Conventional fashion stores bury brand identity under cluttered grids while leaving shoppers uncertain about garment fit, fabric texture, and return policies.',
        research:
          'Analyzed mobile fashion browsing habits and cart-abandonment triggers, identifying size uncertainty and multi-page checkout forms as primary drop-off points.',
        personas: [
          {
            name: 'Zainab Yusuf · Style-Conscious Shopper',
            need: 'Wants editorial inspiration paired with realistic fit notes and instant card checkout.',
          },
        ],
        ia: [
          'Editorial Lookbook → Curated Collections → Product Detail & Fit Guide → Slide-Out Bag → Express Checkout',
        ],
        userFlow: [
          'Browse Collection',
          'Select Size with Fit Guide',
          'Add to Slide-Out Bag',
          'Complete Express Checkout',
        ],
        wireframeNotes:
          'Designed an uncluttered slide-out cart drawer that keeps shoppers anchored within the collection flow.',
        prototypeSteps: [
          {
            label: '01 · Lookbook Hotspot',
            detail:
              'Shoppable editorial layouts linking styled outfits directly to individual pieces.',
          },
          {
            label: '02 · Tactile Fit Selector',
            detail:
              'Clean size matrix with garment measurements and model height context.',
          },
          {
            label: '03 · Express Bag Drawer',
            detail:
              'Zero-redirect checkout preview with clear delivery estimates.',
          },
        ],
        outcomes:
          'Delivered a cohesive brand and commerce system that elevates product presentation while keeping purchase actions fast and intuitive.',
      },
    },
  ],

  process: [
    {
      num: '01',
      title: 'Discover',
      desc: 'Understand the problem through stakeholder alignment, user interviews, and domain exploration.',
    },
    {
      num: '02',
      title: 'Define',
      desc: 'Identify user needs, synthesize research patterns, and frame clear product opportunities.',
    },
    {
      num: '03',
      title: 'Ideate',
      desc: 'Explore solutions across information architecture, user flows, and rapid conceptual sketching.',
    },
    {
      num: '04',
      title: 'Design',
      desc: 'Create intuitive interfaces, scalable design systems, and cohesive visual storytelling.',
    },
    {
      num: '05',
      title: 'Prototype',
      desc: 'Bring concepts to life with interactive flows, micro-interactions, and 3D spatial prototypes.',
    },
    {
      num: '06',
      title: 'Test',
      desc: 'Improve through feedback, usability sessions, and iterative polish before handoff.',
    },
  ],

  skills: [
    { name: 'Product Design', category: 'product', tag: 'End-to-End Strategy' },
    { name: 'UI/UX Design', category: 'product', tag: 'Web & Mobile Systems' },
    { name: 'User Research', category: 'product', tag: 'Discovery & Synthesis' },
    { name: 'Wireframing', category: 'product', tag: 'Structure & Flows' },
    { name: 'Prototyping', category: 'product', tag: 'Interactive Flows' },
    { name: 'Design Systems', category: 'product', tag: 'Tokens & Components' },
    { name: 'Interaction Design', category: 'product', tag: 'Motion & Feedback' },
    { name: 'Figma', category: 'product', tag: 'Primary Design Tool' },
    { name: '3D Design', category: 'visual', tag: 'Modeling & Lighting' },
    { name: 'Spline', category: 'visual', tag: 'Interactive Web 3D' },
    { name: 'Graphic Design', category: 'visual', tag: 'Brand & Editorial' },
  ],

  showcase3d: [
    {
      id: 'orbital-node',
      title: 'Kinetic Torus Composition',
      category: 'Abstract Composition',
      description:
        'Procedural twisted geometry exploring light refraction and rhythmic spatial balance.',
      shape: 'torusKnot',
      accent: '#B8FF3B',
    },
    {
      id: 'spatial-prism',
      title: 'Architectural Monolith',
      category: 'Spatial Experience',
      description:
        'Layered crystalline planes designed as an interactive focal hero for web storytelling.',
      shape: 'icosahedron',
      accent: '#63E6BE',
    },
    {
      id: 'audio-pod',
      title: 'Modular Acoustic Core',
      category: 'Product Render',
      description:
        'Minimal hardware concept study emphasizing chamfered geometry and matte dark finishes.',
      shape: 'capsuleRing',
      accent: '#F4F5F0',
    },
    {
      id: 'gyro-object',
      title: 'Interactive Gyro Relic',
      category: 'Interactive Object',
      description:
        'Multi-axis orbital rings engineered for cursor-reactive Spline & WebGL interfaces.',
      shape: 'gyro',
      accent: '#FFD43B',
    },
  ],

  experience: {
    work: [
      {
        period: 'Current Practice',
        verified: true,
        title: 'Multidisciplinary Digital Designer (Product, UI/UX & 3D)',
        org: 'Independent / Remote · Based in Nigeria',
        desc: 'Designing user-centered digital products, design systems, interactive prototypes, and 3D visual experiences for web and mobile platforms.',
      },
      {
        period: '[Year – Year · Editable Placeholder]',
        verified: false,
        title: '[Previous Role Title — e.g., Product Designer]',
        org: '[Company / Studio Name · Location]',
        desc: 'Editable placeholder: Add verified responsibilities, product domains, and collaboration highlights here.',
      },
      {
        period: '[Year – Year · Editable Placeholder]',
        verified: false,
        title: '[Earlier Role Title — e.g., UI/UX Designer]',
        org: '[Company / Agency Name · Location]',
        desc: 'Editable placeholder: Add verified design projects, team collaborations, and deliverables here.',
      },
    ],
    education: [
      {
        period: '[Year – Year · Editable Placeholder]',
        verified: false,
        title: '[Degree / Program Name]',
        org: '[University / Institution Name]',
        desc: 'Editable placeholder: Enter your verified academic qualification, field of study, and graduation year.',
      },
      {
        period: '[Year · Editable Placeholder]',
        verified: false,
        title: '[UI/UX, Product Design or 3D Certification]',
        org: '[Issuing Organization / Academy]',
        desc: 'Editable placeholder: Add verified certifications in Product Design, Interaction Design, or 3D / Spline.',
      },
    ],
  },
};
