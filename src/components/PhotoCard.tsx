import React, { useState } from 'react';
import { Maximize2, Heart, Camera, MapPin, Eye } from 'lucide-react';
import { Photo } from '../types';

interface PhotoCardProps {
  photo: Photo;
  onOpenLightbox: (photo: Photo) => void;
  onToggleLike: (id: string, e: React.MouseEvent) => void;
  isLiked: boolean;
  priority?: boolean;
  layoutMode: 'auto' | '2' | '3' | '4' | 'bento';
}

export const PhotoCard: React.FC<PhotoCardProps> = ({
  photo,
  onOpenLightbox,
  onToggleLike,
  isLiked,
  priority = false,
  layoutMode
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  // Dynamic Bento sizing class
  const getBentoClasses = () => {
    if (layoutMode !== 'bento') return '';
    const colClass = photo.colSpan === 2 ? 'md:col-span-2' : 'col-span-1';
    const rowClass = photo.rowSpan === 2 ? 'md:row-span-2' : 'row-span-1';
    return `${colClass} ${rowClass}`;
  };

  // Aspect ratio classes for fixed grid modes
  const getAspectClass = () => {
    if (layoutMode === 'bento') return 'h-full min-h-[300px] md:min-h-[360px]';
    switch (photo.aspectRatio) {
      case 'portrait':
        return 'aspect-[3/4]';
      case 'square':
        return 'aspect-square';
      case 'wide':
        return 'aspect-[16/9]';
      case 'landscape':
      default:
        return 'aspect-[4/3]';
    }
  };

  return (
    <div
      id={`photo-card-${photo.id}`}
      onClick={() => onOpenLightbox(photo)}
      className={`group relative overflow-hidden rounded-2xl bg-neutral-900/80 border border-white/10 hover:border-cyan-500/40 transition-all duration-300 cursor-pointer shadow-lg hover:shadow-cyan-500/10 ${getBentoClasses()}`}
    >
      {/* Loading Skeleton Placeholder */}
      {!isLoaded && !imageError && (
        <div className="absolute inset-0 bg-neutral-800/60 animate-pulse flex items-center justify-center">
          <div className="w-8 h-8 rounded-full border-2 border-white/20 border-t-cyan-400 animate-spin" />
        </div>
      )}

      {/* Main Image with Hover Zoom Transition */}
      <div className={`w-full h-full overflow-hidden ${getAspectClass()}`}>
        <img
          src={photo.thumbnailUrl}
          alt={photo.title}
          loading={priority ? 'eager' : 'lazy'}
          onLoad={() => setIsLoaded(true)}
          onError={() => setImageError(true)}
          className={`w-full h-full object-cover transform transition-transform duration-700 ease-out group-hover:scale-105 group-hover:brightness-105 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </div>

      {/* Top Floating Badges (Category & Resolution) */}
      <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none z-10">
        <span className="px-2.5 py-1 rounded-full text-xs font-medium tracking-wide bg-black/60 backdrop-blur-md text-neutral-200 border border-white/15 shadow-sm">
          {photo.category}
        </span>
        <span className="px-2 py-0.5 rounded-full text-[11px] font-mono text-cyan-300 bg-cyan-950/70 backdrop-blur-md border border-cyan-500/30">
          {photo.resolution.split(' ')[0]}
        </span>
      </div>

      {/* Hover Overlay with Metadata & Action Buttons */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 md:p-5 z-20">
        <div className="transform translate-y-3 group-hover:translate-y-0 transition-transform duration-300 ease-out">
          {/* Title and Author */}
          <div className="flex items-start justify-between gap-3 mb-2">
            <div>
              <h3 className="text-white font-semibold text-base md:text-lg leading-snug line-clamp-1 drop-shadow-md">
                {photo.title}
              </h3>
              <p className="text-neutral-300 text-xs flex items-center gap-1.5 mt-0.5">
                <span>{photo.author.name}</span>
                <span className="text-neutral-500 font-mono">{photo.author.handle}</span>
              </p>
            </div>

            {/* Like Button */}
            <button
              id={`like-btn-${photo.id}`}
              type="button"
              aria-label="Like photo"
              onClick={(e) => onToggleLike(photo.id, e)}
              className={`p-2 rounded-full backdrop-blur-md border transition-all duration-200 ${
                isLiked
                  ? 'bg-rose-500/20 border-rose-500 text-rose-400'
                  : 'bg-black/60 border-white/20 text-neutral-300 hover:text-white hover:border-white/40'
              }`}
            >
              <Heart className={`w-4 h-4 ${isLiked ? 'fill-rose-500 text-rose-500' : ''}`} />
            </button>
          </div>

          {/* Location or Camera Quick Info */}
          <div className="flex items-center gap-3 text-[11px] text-neutral-400 font-mono mb-3">
            {photo.location && (
              <span className="flex items-center gap-1 line-clamp-1">
                <MapPin className="w-3 h-3 text-cyan-400" />
                {photo.location}
              </span>
            )}
            {photo.cameraInfo && (
              <span className="hidden sm:flex items-center gap-1 line-clamp-1">
                <Camera className="w-3 h-3 text-neutral-400" />
                {photo.cameraInfo.camera.split(' ')[0]} · {photo.cameraInfo.aperture}
              </span>
            )}
          </div>

          {/* Tags & Click to Expand Prompt */}
          <div className="flex items-center justify-between pt-2 border-t border-white/10 text-xs">
            <div className="flex items-center gap-1.5 flex-wrap">
              {photo.tags.slice(0, 2).map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 rounded text-[10px] font-mono bg-white/10 text-neutral-300 border border-white/10"
                >
                  #{tag}
                </span>
              ))}
            </div>

            <span className="inline-flex items-center gap-1 text-cyan-400 font-medium text-xs group-hover:translate-x-0.5 transition-transform">
              <Eye className="w-3.5 h-3.5" />
              <span>Expand</span>
            </span>
          </div>
        </div>
      </div>

      {/* Subtle border highlight */}
      <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10 pointer-events-none group-hover:ring-cyan-500/30 transition-all duration-300" />
    </div>
  );
};
