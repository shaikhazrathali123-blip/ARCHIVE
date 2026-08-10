import { Poster, PosterSize, FrameOption, PaperFinish } from '../types';

export const POSTER_SIZES: PosterSize[] = [
  { id: 'a5', label: 'A5', dimensions: '14.8 × 21 cm', priceDelta: 0 },
  { id: 'a4', label: 'A4', dimensions: '21 × 29.7 cm', priceDelta: 12 },
  { id: 'a3', label: 'A3', dimensions: '29.7 × 42 cm', priceDelta: 24 },
];

export const FRAME_OPTIONS: FrameOption[] = [
  { 
    id: 'none', 
    name: 'Without Frame', 
    color: '#171717', 
    borderStyle: 'border-0', 
    price: 0, 
    description: 'Archival print only, shipped safely rolled in protective tube.' 
  },
  { 
    id: 'black-frame', 
    name: 'Matte Black Frame', 
    color: '#000000', 
    borderStyle: 'border-[6px] border-neutral-900 shadow-2xl', 
    price: 20, 
    description: 'Sleek matte black wood frame with crystal clear protective glass.' 
  },
  { 
    id: 'white-frame', 
    name: 'Minimal White Frame', 
    color: '#f5f5f5', 
    borderStyle: 'border-[6px] border-neutral-300 shadow-2xl', 
    price: 20, 
    description: 'Clean white wood frame with high-contrast mat mount.' 
  },
 
];

export const PAPER_FINISHES: PaperFinish[] = [
  { 
    id: 'cotton-rag', 
    name: '300gsm Archival Cotton Smooth', 
    weight: '300 GSM', 
    price: 0, 
    description: '100% pure rag paper with velvet smooth surface and deep jet blacks.' 
  },
  { 
    id: 'german-etching', 
    name: '310gsm Textured Fine Art', 
    weight: '310 GSM', 
    price: 12, 
    description: 'Hahnemühle traditional mould-made paper with delicate copperplate feel.' 
  },
  { 
    id: 'satin-baryta', 
    name: '325gsm Satin Baryta Photo', 
    weight: '325 GSM', 
    price: 18, 
    description: 'Barium sulphate coating offering darkroom-grade optical density and sheen.' 
  },
];

export const POSTERS: Poster[] = [
  {
    id: 'p1',
    code: 'ARCH-001',
    title: 'MONOLITH NO. 01',
    subtitle: 'Brutalist Concrete Elevation',
    category: 'Architectural',
    aspectRatio: '3:4 Portrait',
    basePrice: 42,
    imageUrl: 'https://i.pinimg.com/1200x/af/34/69/af3469fb6afb30277a85256b36d44664.jpg',
    mockupUrl: 'https://i.pinimg.com/1200x/af/34/69/af3469fb6afb30277a85256b36d44664.jpg',
    artist: 'STUDIO BLK / TOKYO',
    year: '2025',
    edition: 'Edition of 150',
    description: 'An exploration of shadow and light across raw concrete geometry in Ginza. Captured on 35mm monochrome medium format film.',
    isNew: true,
    isLimited: true,
    highResDetails: {
      dpi: 300,
      dimensionsPx: '8400 × 11200 px',
      fileSizeMb: 48.2,
      format: 'TIFF / Vector Ultra HD'
    }
  },
  {
    id: 'p2',
    code: 'TYPO-002',
    title: 'KINETIC SILENCE',
    subtitle: 'Swiss Minimalist Type Grid',
    category: 'Typography',
    aspectRatio: '3:4 Portrait',
    basePrice: 38,
    imageUrl: 'https://i.pinimg.com/736x/5d/d9/dd/5dd9dd1ae58060dfcaec85759f1e2e68.jpg',
    mockupUrl: 'https://i.pinimg.com/736x/30/b5/b7/30b5b74f48039140f6c3c98176cd344d.jpg',
    artist: 'HANS VOGEL / ZÜRICH',
    year: '2024',
    edition: 'Open Archive',
    description: 'Deconstructed grotesque typography investigating structural silence and optical negative space.',
    isNew: true,
    isLimited: false,
    highResDetails: {
      dpi: 300,
      dimensionsPx: '7200 × 9600 px',
      fileSizeMb: 36.5,
      format: 'Vector PDF & PNG'
    }
  },
  {
    id: 'p3',
    code: 'GEO-003',
    title: 'ELLIPSE IN SHADOW',
    subtitle: 'Geometric Minimal Void',
    category: 'Abstract Geometry',
    aspectRatio: '1:1 Square',
    basePrice: 45,
    imageUrl: 'https://i.pinimg.com/736x/68/6a/ce/686ace92e2cba47aabff0766caf0ed7d.jpg',
    mockupUrl: 'https://i.pinimg.com/736x/68/6a/ce/686ace92e2cba47aabff0766caf0ed7d.jpg',
    artist: 'E. LAURENT / PARIS',
    year: '2026',
    edition: 'Edition of 50',
    description: 'Pure geometric reduction balancing light gradient curves against an impenetrable black background.',
    isNew: false,
    isLimited: true,
    highResDetails: {
      dpi: 300,
      dimensionsPx: '8000 × 8000 px',
      fileSizeMb: 42.1,
      format: 'ProRes Master'
    }
  },
  {
    id: 'p4',
    code: 'BOT-004',
    title: 'PALM SILHOUETTE NO. 09',
    subtitle: 'High Contrast Botanical Inversion',
    category: 'Minimalist Botanicals',
    aspectRatio: '3:4 Portrait',
    basePrice: 40,
    imageUrl: 'https://i.pinimg.com/736x/b4/11/93/b4119373413f9fe78422ca40b517bbf5.jpg',
    mockupUrl: 'https://i.pinimg.com/736x/b4/11/93/b4119373413f9fe78422ca40b517bbf5.jpg',
    artist: 'M. SVENSSON / COPENHAGEN',
    year: '2025',
    edition: 'Open Archive',
    description: 'Inverted shadow exposure of desert foliage against pure white glare. Extreme tonal precision.',
    isNew: false,
    isLimited: false,
    highResDetails: {
      dpi: 300,
      dimensionsPx: '7500 × 10000 px',
      fileSizeMb: 39.8,
      format: 'TIFF Uncompressed'
    }
  },
  {
    id: 'p5',
    code: 'PORT-005',
    title: 'THE OBSERVER',
    subtitle: 'High Contrast Portrait Study',
    category: 'Monochrome Portraits',
    aspectRatio: '3:4 Portrait',
    basePrice: 48,
    imageUrl: 'https://i.pinimg.com/736x/00/f8/40/00f840ef20527586776680f139b7e948.jpg',
    mockupUrl: 'https://i.pinimg.com/736x/00/f8/40/00f840ef20527586776680f139b7e948.jpg',
    artist: 'K. CHEN / BERLIN',
    year: '2025',
    edition: 'Edition of 100',
    description: 'Chiaroscuro studio portrait capturing intense gaze emerging from absolute dark canvas.',
    isNew: true,
    isLimited: true,
    highResDetails: {
      dpi: 300,
      dimensionsPx: '9000 × 12000 px',
      fileSizeMb: 52.0,
      format: 'RAW Studio Export'
    }
  },
  {
    id: 'p6',
    code: 'LAND-006',
    title: 'FOG OVER REYKJAVIK',
    subtitle: 'Subtle Horizon & Volcanic Earth',
    category: 'Dark Moody Landscapes',
    aspectRatio: '16:9 Cinema',
    basePrice: 52,
    imageUrl: 'https://i.pinimg.com/736x/1f/eb/04/1feb04521c836f69d2a09b9c3f092700.jpg',
    mockupUrl: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1200&sat=-100',
    artist: 'A. JÓNSSON / REYKJAVÍK',
    year: '2024',
    edition: 'Open Archive',
    description: 'Low-slung winter sun over basalt fields. Deep textural contrast with micro tonal gradations.',
    isNew: false,
    isLimited: false,
    highResDetails: {
      dpi: 300,
      dimensionsPx: '11200 × 6300 px',
      fileSizeMb: 46.4,
      format: 'Ultra Wide TIFF'
    }
  }
];
