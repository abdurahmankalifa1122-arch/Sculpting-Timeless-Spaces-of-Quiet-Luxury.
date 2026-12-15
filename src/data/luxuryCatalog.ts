export type CollectionCategory =
  | 'All Spaces'
  | 'Living & Lounge'
  | 'Bespoke Lighting'
  | 'Sculptural Furniture'
  | 'Hospitality & Commercial';

export interface CollectionItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<CollectionCategory, 'All Spaces'>;
  location: string;
  year: string;
  materials: string;
  dimensions: string;
  leadTime: string;
  investmentRange: string;
  imageUrl: string;
  imageAlt: string;
  editorialNote: string;
  featuredSpan?: 'tall' | 'wide' | 'standard';
}

export interface ProcessPhase {
  number: string;
  title: string;
  duration: string;
  description: string;
  deliverable: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  project: string;
  outcome: string;
}

export type SpaceType =
  | 'Penthouse / Villa'
  | 'Luxury Residence'
  | 'Boutique Hotel / Lounge'
  | 'Executive Office';

export type DesignTier =
  | 'Curated Styling'
  | 'Full Interior Architecture'
  | 'Bespoke Turnkey Estate';

export interface ConsultationPrefill {
  service?: string;
  budgetTier?: string;
  projectNotes?: string;
}

export const HERO_IMAGE_URL =
  'https://images.unsplash.com/photo-1618219740975-d40978bb7378?auto=format&fit=crop&w=1800&q=85';

export const BEFORE_SHELL_IMAGE_URL =
  'https://images.unsplash.com/photo-1519642918688-7e43b19245d8?auto=format&fit=crop&w=1600&q=85';

export const AFTER_TRANSFORMED_IMAGE_URL =
  'https://images.unsplash.com/photo-1628744876497-eb30460be9f6?auto=format&fit=crop&w=1600&q=85';

export const COLLECTION_CATEGORIES: CollectionCategory[] = [
  'All Spaces',
  'Living & Lounge',
  'Bespoke Lighting',
  'Sculptural Furniture',
  'Hospitality & Commercial',
];

export const COLLECTION_ITEMS: CollectionItem[] = [
  {
    id: 'travertine-pavilion',
    title: 'The Travertine Pavilion',
    subtitle: 'Double-Height Private Residence',
    category: 'Living & Lounge',
    location: 'Lake Como, Italy',
    year: '2026',
    materials: 'Honed Roman Travertine · Bouclé Wool · Smoked Brass',
    dimensions: '142 m² Great Room · 4.8 m Clerestory Elevation',
    leadTime: '14–18 Weeks',
    investmentRange: '$95,000 – $140,000',
    imageUrl:
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=85',
    imageAlt:
      'Double-height minimalist living pavilion with clerestory timber windows, arched brushed brass floor lamp, and modular textured wool seating',
    editorialNote:
      'Conceived around natural northern daylight and warm mineral plaster, this lakeside salon pairs low-slung modular upholstery with hand-finished walnut millwork and an overarching brushed brass floor luminaire.',
    featuredSpan: 'tall',
  },
  {
    id: 'solstice-pendant-cluster',
    title: 'Solstice Brass Pendant Cluster',
    subtitle: 'Hand-Spun Architectural Illumination',
    category: 'Bespoke Lighting',
    location: 'Zurich Atelier Commission',
    year: '2026',
    materials: 'Brushed Champagne Gold Brass · Frosted Opal Diffusers · Black Silk Cord',
    dimensions: 'Drop Span 180 cm – 310 cm · 5-Dome Asymmetric Array',
    leadTime: '8–10 Weeks',
    investmentRange: '$14,500 – $22,000',
    imageUrl:
      'https://images.unsplash.com/photo-1540932239986-30128078f3c5?auto=format&fit=crop&w=1400&q=85',
    imageAlt:
      'Staggered cluster of hand-spun brushed champagne gold dome pendant lights casting warm architectural glow against a neutral plaster wall',
    editorialNote:
      'Each shade is lathe-spun from solid brass and hand-brushed to create an unbroken satin horizon. Tuned to 2400K warm-dimming optics to bathe travertine dining slabs in gallery-grade illumination.',
    featuredSpan: 'standard',
  },
  {
    id: 'atelier-ochre-lounge',
    title: 'Atelier Ochre Lounge & Plinth',
    subtitle: 'Private Collector Reading Alcove',
    category: 'Sculptural Furniture',
    location: 'Mayfair, London',
    year: '2025',
    materials: 'Belgian Mohair Velvet · Raw Pietra Grey Marble · Satin Brass',
    dimensions: 'Chair 84 × 88 × 76 cm · Plinth Table Ø 46 cm',
    leadTime: '10–12 Weeks',
    investmentRange: '$18,000 – $29,500',
    imageUrl:
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1400&q=85',
    imageAlt:
      'Sculptural ochre mohair armchair beside a minimalist marble plinth side table and slender brushed brass reading floor lamp',
    editorialNote:
      'A quiet study in proportion and tactile tension—pairing tailored saffron mohair upholstery with an architectural cantilever brass luminaire and a solid carved marble cylinder pedestal.',
    featuredSpan: 'standard',
  },
  {
    id: 'obsidian-limestone-atrium',
    title: 'Obsidian & Limestone Atrium',
    subtitle: 'Architectural Stair & Dining Gallery',
    category: 'Living & Lounge',
    location: 'Tribeca, New York',
    year: '2026',
    materials: 'Bush-Hammered Limestone · Blackened Steel · Vertical Western Cedar',
    dimensions: '260 m² Full-Floor Loft · 3.6 m Cantilevered Stair',
    leadTime: '20–24 Weeks',
    investmentRange: '$165,000 – $240,000',
    imageUrl:
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=85',
    imageAlt:
      'Minimalist luxury loft featuring large-format limestone wall cladding, blackened steel floating staircase, cedar slat screen, and matte black dining table',
    editorialNote:
      'Designed as a serene urban sanctuary where structural steel, acoustic cedar slats, and precision-cut limestone panels frame unbroken sightlines across the dining gallery into the garden terrace.',
    featuredSpan: 'wide',
  },
  {
    id: 'vespera-boutique-suite',
    title: 'Vespera Boutique Suite',
    subtitle: 'Hospitality Sanctuary & Acoustic Joinery',
    category: 'Hospitality & Commercial',
    location: 'Kyoto & Milan Editions',
    year: '2025',
    materials: 'Fluted Smoked Oak · Cashmere Flannel Headboard · Alabaster Sconces',
    dimensions: '68 m² Corner Suite · Full-Height Acoustic Drapery',
    leadTime: '12–16 Weeks',
    investmentRange: '$48,000 – $76,000',
    imageUrl:
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1400&q=85',
    imageAlt:
      'Serene boutique luxury hotel suite with architectural paneled headboard, natural oak nightstands, warm alabaster lamps, and floor-to-ceiling sheer drapery',
    editorialNote:
      'Crafted for discerning hospitality developers seeking residential warmth at commercial durability standards—integrating concealed acoustic paneling, bespoke wool textiles, and calibrated evening light scenes.',
    featuredSpan: 'standard',
  },
  {
    id: 'monolith-stone-sanctuary',
    title: 'Monolith Stone Sanctuary',
    subtitle: 'Bespoke Wellness & Bath Architecture',
    category: 'Sculptural Furniture',
    location: 'Geneva, Switzerland',
    year: '2026',
    materials: 'Honed Basaltina Slate · Cast Mineral Composite Vessel · Brushed Gunmetal',
    dimensions: '38 m² Primary Bath · 190 cm Sculpted Soaking Monolith',
    leadTime: '14–16 Weeks',
    investmentRange: '$54,000 – $82,000',
    imageUrl:
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1400&q=85',
    imageAlt:
      'Architectural luxury bathroom clad in matte obsidian slate tiles with a freestanding sculpted white soaking tub and horizontal clerestory window',
    editorialNote:
      'A meditative private spa anchored by seamless large-format basalt stone cladding, an organically contoured freestanding soaking vessel, and horizontal clerestory glazing that washes the ceiling in soft daylight.',
    featuredSpan: 'standard',
  },
];

export const DESIGN_PROCESS_PHASES: ProcessPhase[] = [
  {
    number: '01.',
    title: 'Spatial Discovery & Concept',
    duration: 'Weeks 1 – 3',
    description:
      'Architectural site survey, daylight orientation study, circulation analysis, and narrative moodboards establishing your spatial identity.',
    deliverable: 'Master Spatial Dossier & Architectural Direction',
  },
  {
    number: '02.',
    title: '3D Visualization & Material Curation',
    duration: 'Weeks 4 – 7',
    description:
      'Photorealistic lighting simulations paired with physical stone, textile, and patinated metal sample coffrets delivered directly to your door.',
    deliverable: '8K Spatial Renders & Physical Material Coffret',
  },
  {
    number: '03.',
    title: 'Artisan Fabrication & Sourcing',
    duration: 'Weeks 8 – 16',
    description:
      'Commissioning bespoke millwork, Italian stone carving, custom bronze luminaires, and museum-grade vintage pieces from private ateliers.',
    deliverable: 'Bespoke Production & Factory Quality Audits',
  },
  {
    number: '04.',
    title: 'White-Glove Installation & Styling',
    duration: 'Weeks 17 – 20',
    description:
      'Insured international freight, architectural lighting calibration, art placement, and final tactile styling for effortless turnkey handover.',
    deliverable: 'Turnkey Residence Handover & Care Archive',
  },
];

export const CLIENT_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'al-mansoor-penthouse',
    quote:
      'Before MAHI DECOR intervened, our 420-square-meter penthouse felt cavernous and acoustically harsh. Their team introduced honed travertine volumes, bespoke smoked-oak partitions, and calibrated 2400K lighting—transforming a cold concrete shell into the calmest sanctuary we have ever inhabited.',
    author: 'Tariq Al-Mansoor',
    role: 'Private Residence Owner',
    project: 'Downtown Penthouse · 420 m² Turnkey Estate',
    outcome: 'Completed in 22 weeks on fixed architectural budget',
  },
  {
    id: 'vermeer-hospitality',
    quote:
      'We required a boutique lobby and twenty-four signature suites that avoided predictable hotel ornament. MAHI DECOR sourced quarry-direct limestone, commissioned custom brass lighting, and elevated our average nightly rate by 38% within the first quarter of opening.',
    author: 'Elena Rostova-Vermeer',
    role: 'Managing Director, Aurelia Hospitality Group',
    project: 'The Aurelia Boutique Hotel · Milan',
    outcome: 'Winner of European Hospitality Interior Distinction',
  },
  {
    id: 'kensington-townhouse',
    quote:
      'Their material coffret arrived in London with hand-rubbed bronze plates, Belgian bouclé swatches, and scaled elevations before a single wall was touched. Every millimeter during installation matched the 3D architectural dossier without compromise.',
    author: 'Julian & Claire Beaumont',
    role: 'Art Collectors & Townhouse Principals',
    project: 'Kensington Georgian Residence · 310 m²',
    outcome: 'Full interior architecture & custom gallery lighting',
  },
];
