export interface Photo {
  id: string;
  title: string;
  category: string;
  url: string;
  thumbnailUrl: string;
  aspectRatio: 'landscape' | 'portrait' | 'square' | 'wide';
  colSpan?: number; // For CSS Grid dynamic bento layout
  rowSpan?: number;
  author: {
    name: string;
    handle: string;
    avatarUrl?: string;
  };
  location?: string;
  date: string;
  cameraInfo?: {
    camera: string;
    lens: string;
    iso: string;
    aperture: string;
    shutter: string;
    focalLength: string;
  };
  tags: string[];
  likes: number;
  resolution: string;
  colorPalette?: string[];
}

export type GridColumns = 'auto' | '2' | '3' | '4' | 'bento';
export type AspectRatioFilter = 'all' | 'landscape' | 'portrait' | 'square';
export type SortOption = 'featured' | 'newest' | 'popular' | 'title';
