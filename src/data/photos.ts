import { Photo } from '../types';

export const INITIAL_PHOTOS: Photo[] = [
  {
    id: 'photo-1',
    title: 'Chromatic Cybernetic Terminal',
    category: 'Cyberpunk',
    url: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=2000&q=90',
    thumbnailUrl: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80',
    aspectRatio: 'landscape',
    colSpan: 2,
    rowSpan: 1,
    author: {
      name: 'Fabian Grohs',
      handle: '@fabiangrohs',
      avatarUrl: 'https://images.unsplash.com/profile-1507727409257-2c1b181ca512?auto=format&fit=crop&w=120&q=80'
    },
    location: 'Tokyo, Japan',
    date: '2024-03-15',
    cameraInfo: {
      camera: 'Sony A7R V',
      lens: 'FE 24-70mm F2.8 GM II',
      iso: '400',
      aperture: 'f/2.8',
      shutter: '1/160s',
      focalLength: '35mm'
    },
    tags: ['Cyberpunk', 'Neon', 'Hacker', 'LED'],
    likes: 1420,
    resolution: '6000 × 4000',
    colorPalette: ['#00F0FF', '#FF0055', '#101222', '#7A22FF']
  },
  {
    id: 'photo-2',
    title: 'Holographic Torus Mesh',
    category: '3D & CGI',
    url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=2000&q=90',
    thumbnailUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
    aspectRatio: 'square',
    colSpan: 1,
    rowSpan: 1,
    author: {
      name: 'Milad Fakurian',
      handle: '@fakurian',
      avatarUrl: 'https://images.unsplash.com/profile-1608240502123-2895690623a6image?auto=format&fit=crop&w=120&q=80'
    },
    location: 'Octane Render Studio',
    date: '2024-04-02',
    cameraInfo: {
      camera: 'Cinema 4D / Redshift',
      lens: 'Spherical 50mm Virtual',
      iso: '100',
      aperture: 'f/1.4',
      shutter: '1/500s',
      focalLength: '50mm'
    },
    tags: ['3D Art', 'Generative', 'Mesh', 'Iridescent'],
    likes: 2840,
    resolution: '4096 × 4096',
    colorPalette: ['#FF5E7E', '#8B5CF6', '#3B82F6', '#0F172A']
  },
  {
    id: 'photo-3',
    title: 'Monolithic Titanium Matrix',
    category: 'Architecture',
    url: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=2000&q=90',
    thumbnailUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80',
    aspectRatio: 'portrait',
    colSpan: 1,
    rowSpan: 2,
    author: {
      name: 'Simone Hutsch',
      handle: '@heysimone',
      avatarUrl: 'https://images.unsplash.com/profile-1507727409257-2c1b181ca512?auto=format&fit=crop&w=120&q=80'
    },
    location: 'Berlin, Germany',
    date: '2024-02-18',
    cameraInfo: {
      camera: 'Fujifilm GFX 100S',
      lens: 'GF 32-64mm F4 R LM WR',
      iso: '200',
      aperture: 'f/8.0',
      shutter: '1/250s',
      focalLength: '45mm'
    },
    tags: ['Architecture', 'Minimal', 'Brutalism', 'Facade'],
    likes: 954,
    resolution: '3840 × 5760',
    colorPalette: ['#E2E8F0', '#475569', '#0F172A', '#38BDF8']
  },
  {
    id: 'photo-4',
    title: 'Prismatic Dispersion Sphere',
    category: '3D & CGI',
    url: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=2000&q=90',
    thumbnailUrl: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=800&q=80',
    aspectRatio: 'landscape',
    colSpan: 2,
    rowSpan: 1,
    author: {
      name: 'DeepMind Visuals',
      handle: '@googledeepmind',
      avatarUrl: 'https://images.unsplash.com/profile-1608240502123-2895690623a6image?auto=format&fit=crop&w=120&q=80'
    },
    location: 'Simulation Lab',
    date: '2024-05-10',
    cameraInfo: {
      camera: 'Raytraced Glass Shader',
      lens: 'Cauchy Dispersion Optical',
      iso: '64',
      aperture: 'f/2.0',
      shutter: '1/1000s',
      focalLength: '85mm'
    },
    tags: ['Prism', 'Refraction', 'Glass', 'Chromatic'],
    likes: 3120,
    resolution: '5120 × 2880',
    colorPalette: ['#A855F7', '#EC4899', '#06B6D4', '#1E1B4B']
  },
  {
    id: 'photo-5',
    title: 'Subterranean Neon Transit',
    category: 'Night Neon',
    url: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=2000&q=90',
    thumbnailUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=800&q=80',
    aspectRatio: 'square',
    colSpan: 1,
    rowSpan: 1,
    author: {
      name: 'Sean Foley',
      handle: '@seanfoley',
      avatarUrl: 'https://images.unsplash.com/profile-1507727409257-2c1b181ca512?auto=format&fit=crop&w=120&q=80'
    },
    location: 'Seoul, South Korea',
    date: '2024-01-29',
    cameraInfo: {
      camera: 'Leica Q3',
      lens: 'Summilux 28mm f/1.7 ASPH',
      iso: '800',
      aperture: 'f/1.7',
      shutter: '1/80s',
      focalLength: '28mm'
    },
    tags: ['Neon', 'Night', 'Seoul', 'Metro'],
    likes: 1890,
    resolution: '4000 × 4000',
    colorPalette: ['#EF4444', '#3B82F6', '#111827', '#F59E0B']
  },
  {
    id: 'photo-6',
    title: 'Geometric Concrete Atrium',
    category: 'Architecture',
    url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=90',
    thumbnailUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
    aspectRatio: 'wide',
    colSpan: 2,
    rowSpan: 1,
    author: {
      name: 'Joel Filipe',
      handle: '@joelfilip',
      avatarUrl: 'https://images.unsplash.com/profile-1507727409257-2c1b181ca512?auto=format&fit=crop&w=120&q=80'
    },
    location: 'Madrid, Spain',
    date: '2024-02-05',
    cameraInfo: {
      camera: 'Canon EOS R5',
      lens: 'RF 15-35mm F2.8 L IS USM',
      iso: '100',
      aperture: 'f/7.1',
      shutter: '1/320s',
      focalLength: '18mm'
    },
    tags: ['Architecture', 'Skyline', 'Glass', 'Lines'],
    likes: 1675,
    resolution: '5472 × 3648',
    colorPalette: ['#0284C7', '#64748B', '#0F172A', '#F8FAFC']
  },
  {
    id: 'photo-7',
    title: 'Synthetic Fluid Dynamics',
    category: '3D & CGI',
    url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=2000&q=90',
    thumbnailUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
    aspectRatio: 'portrait',
    colSpan: 1,
    rowSpan: 2,
    author: {
      name: 'Lucas Gouvêa',
      handle: '@lucasgouvea',
      avatarUrl: 'https://images.unsplash.com/profile-1608240502123-2895690623a6image?auto=format&fit=crop&w=120&q=80'
    },
    location: 'Houdini Simulation',
    date: '2024-03-22',
    cameraInfo: {
      camera: 'Houdini Karma XPU',
      lens: 'Anamorphic 40mm',
      iso: '160',
      aperture: 'f/2.8',
      shutter: '1/400s',
      focalLength: '40mm'
    },
    tags: ['VFX', 'Fluid', 'Abstract', 'Iridescent'],
    likes: 2110,
    resolution: '3600 × 5400',
    colorPalette: ['#6366F1', '#A855F7', '#EC4899', '#030712']
  },
  {
    id: 'photo-8',
    title: 'Nocturnal Shinjuku Crossing',
    category: 'Night Neon',
    url: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=2000&q=90',
    thumbnailUrl: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80',
    aspectRatio: 'landscape',
    colSpan: 2,
    rowSpan: 1,
    author: {
      name: 'Aleksandar Pasaric',
      handle: '@apasaric',
      avatarUrl: 'https://images.unsplash.com/profile-1507727409257-2c1b181ca512?auto=format&fit=crop&w=120&q=80'
    },
    location: 'Tokyo, Japan',
    date: '2024-04-14',
    cameraInfo: {
      camera: 'Nikon Z9',
      lens: 'NIKKOR Z 24-70mm f/2.8 S',
      iso: '640',
      aperture: 'f/2.8',
      shutter: '1/125s',
      focalLength: '35mm'
    },
    tags: ['Tokyo', 'Street', 'Night', 'Rain'],
    likes: 4210,
    resolution: '6000 × 4000',
    colorPalette: ['#38BDF8', '#F43F5E', '#1E293B', '#FBBF24']
  },
  {
    id: 'photo-9',
    title: 'Bioluminescent Deep Abyss',
    category: 'Abstract',
    url: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=2000&q=90',
    thumbnailUrl: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=800&q=80',
    aspectRatio: 'landscape',
    colSpan: 1,
    rowSpan: 1,
    author: {
      name: 'Geordanna Cordero',
      handle: '@geordannac',
      avatarUrl: 'https://images.unsplash.com/profile-1608240502123-2895690623a6image?auto=format&fit=crop&w=120&q=80'
    },
    location: 'Monterey Bay, CA',
    date: '2024-02-11',
    cameraInfo: {
      camera: 'Sony FX3',
      lens: 'FE 90mm F2.8 Macro G OSS',
      iso: '12800',
      aperture: 'f/2.8',
      shutter: '1/200s',
      focalLength: '90mm'
    },
    tags: ['Bioluminescence', 'Abyss', 'Deep', 'Glow'],
    likes: 1780,
    resolution: '4240 × 2832',
    colorPalette: ['#06B6D4', '#3B82F6', '#020617', '#10B981']
  },
  {
    id: 'photo-10',
    title: 'Brutalist Concrete Helix',
    category: 'Architecture',
    url: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=2000&q=90',
    thumbnailUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80',
    aspectRatio: 'square',
    colSpan: 1,
    rowSpan: 1,
    author: {
      name: 'Maurus Brand',
      handle: '@maurusbrand',
      avatarUrl: 'https://images.unsplash.com/profile-1507727409257-2c1b181ca512?auto=format&fit=crop&w=120&q=80'
    },
    location: 'Basel, Switzerland',
    date: '2024-03-08',
    cameraInfo: {
      camera: 'Hasselblad X2D 100C',
      lens: 'XCD 38mm f/2.5 V',
      iso: '100',
      aperture: 'f/5.6',
      shutter: '1/500s',
      focalLength: '38mm'
    },
    tags: ['Architecture', 'Spiral', 'Monochrome', 'Geometry'],
    likes: 1245,
    resolution: '4500 × 4500',
    colorPalette: ['#CBD5E1', '#64748B', '#0F172A', '#94A3B8']
  },
  {
    id: 'photo-11',
    title: 'Neon Vapor Cyber Alley',
    category: 'Cyberpunk',
    url: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&w=2000&q=90',
    thumbnailUrl: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&w=800&q=80',
    aspectRatio: 'landscape',
    colSpan: 2,
    rowSpan: 1,
    author: {
      name: 'Steven Diaz',
      handle: '@stevendiaz',
      avatarUrl: 'https://images.unsplash.com/profile-1608240502123-2895690623a6image?auto=format&fit=crop&w=120&q=80'
    },
    location: 'Hong Kong',
    date: '2024-05-01',
    cameraInfo: {
      camera: 'Sony A1',
      lens: 'FE 50mm F1.2 GM',
      iso: '500',
      aperture: 'f/1.2',
      shutter: '1/200s',
      focalLength: '50mm'
    },
    tags: ['Hong Kong', 'Cyberpunk', 'Neon', 'Atmosphere'],
    likes: 3890,
    resolution: '6000 × 4000',
    colorPalette: ['#EC4899', '#06B6D4', '#18181B', '#EAB308']
  },
  {
    id: 'photo-12',
    title: 'Quantum Wave Interference',
    category: 'Abstract',
    url: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=2000&q=90',
    thumbnailUrl: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80',
    aspectRatio: 'portrait',
    colSpan: 1,
    rowSpan: 1,
    author: {
      name: 'Steve Johnson',
      handle: '@stevejohnson',
      avatarUrl: 'https://images.unsplash.com/profile-1507727409257-2c1b181ca512?auto=format&fit=crop&w=120&q=80'
    },
    location: 'Studio Abstract',
    date: '2024-04-18',
    cameraInfo: {
      camera: 'Phase One IQ4 150MP',
      lens: 'Schneider Kreuznach 80mm LS',
      iso: '50',
      aperture: 'f/11',
      shutter: '1/60s',
      focalLength: '80mm'
    },
    tags: ['Abstract', 'Color Theory', 'Paint', 'Fluid'],
    likes: 1980,
    resolution: '4000 × 6000',
    colorPalette: ['#F97316', '#3B82F6', '#1E1B4B', '#10B981']
  }
];

export const CATEGORIES = ['All', 'Cyberpunk', '3D & CGI', 'Architecture', 'Night Neon', 'Abstract'] as const;
