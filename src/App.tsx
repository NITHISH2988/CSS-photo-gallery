import React, { useState, useMemo } from 'react';
import { INITIAL_PHOTOS, CATEGORIES } from './data/photos';
import { Photo, GridColumns, AspectRatioFilter, SortOption } from './types';
import { DotMatrixBackground } from './components/DotMatrixBackground';
import { GalleryHeader } from './components/GalleryHeader';
import { PhotoCard } from './components/PhotoCard';
import { LightboxCarousel } from './components/LightboxCarousel';
import { UploadModal } from './components/UploadModal';
import { Sparkles, SlidersHorizontal, ImageOff } from 'lucide-react';

export default function App() {
  const [photos, setPhotos] = useState<Photo[]>(INITIAL_PHOTOS);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [layoutMode, setLayoutMode] = useState<GridColumns>('bento');
  const [aspectFilter, setAspectFilter] = useState<AspectRatioFilter>('all');
  const [sortOption, setSortOption] = useState<SortOption>('featured');
  const [activePhotoId, setActivePhotoId] = useState<string | null>(null);
  const [likedPhotoIds, setLikedPhotoIds] = useState<Set<string>>(new Set(['photo-1', 'photo-4']));
  const [isUploadOpen, setIsUploadOpen] = useState<boolean>(false);

  // Toggle like
  const handleToggleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setLikedPhotoIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });

    setPhotos((prev) =>
      prev.map((photo) => {
        if (photo.id === id) {
          const isLikedNow = !likedPhotoIds.has(id);
          return {
            ...photo,
            likes: isLikedNow ? photo.likes + 1 : Math.max(0, photo.likes - 1)
          };
        }
        return photo;
      })
    );
  };

  // Add custom photo
  const handleAddPhoto = (newPhoto: Photo) => {
    setPhotos((prev) => [newPhoto, ...prev]);
  };

  // Filter and sort photos
  const filteredPhotos = useMemo(() => {
    return photos
      .filter((photo) => {
        // Category filter
        if (selectedCategory !== 'All' && photo.category !== selectedCategory) {
          return false;
        }

        // Aspect ratio filter
        if (aspectFilter !== 'all' && photo.aspectRatio !== aspectFilter) {
          return false;
        }

        // Search query
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchTitle = photo.title.toLowerCase().includes(q);
          const matchAuthor = photo.author.name.toLowerCase().includes(q);
          const matchLocation = photo.location?.toLowerCase().includes(q);
          const matchCamera = photo.cameraInfo?.camera.toLowerCase().includes(q);
          const matchTags = photo.tags.some((t) => t.toLowerCase().includes(q));
          return matchTitle || matchAuthor || matchLocation || matchCamera || matchTags;
        }

        return true;
      })
      .sort((a, b) => {
        switch (sortOption) {
          case 'popular':
            return b.likes - a.likes;
          case 'newest':
            return new Date(b.date).getTime() - new Date(a.date).getTime();
          case 'title':
            return a.title.localeCompare(b.title);
          case 'featured':
          default:
            return 0;
        }
      });
  }, [photos, selectedCategory, aspectFilter, searchQuery, sortOption]);

  // CSS Grid class generator based on layoutMode
  const getGridClasses = () => {
    switch (layoutMode) {
      case '2':
        return 'grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6';
      case '3':
        return 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6';
      case '4':
        return 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6';
      case 'bento':
      default:
        return 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 auto-rows-[240px] md:auto-rows-[280px] gap-4 md:gap-6 grid-flow-dense';
    }
  };

  return (
    <div className="relative min-h-screen bg-[#07080c] text-neutral-100 selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Interactive LED Dot Matrix Canvas & CRT Scanline Background */}
      <DotMatrixBackground interactive={true} />

      {/* Main Gallery Content Container */}
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Header & Controls */}
        <GalleryHeader
          categories={CATEGORIES}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          layoutMode={layoutMode}
          onChangeLayoutMode={setLayoutMode}
          aspectFilter={aspectFilter}
          onChangeAspectFilter={setAspectFilter}
          sortOption={sortOption}
          onChangeSortOption={setSortOption}
          totalPhotos={photos.length}
          filteredCount={filteredPhotos.length}
          onOpenUpload={() => setIsUploadOpen(true)}
        />

        {/* GALLERY SECTION: CSS GRID WITH SMOOTH HOVER ZOOM */}
        <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          {filteredPhotos.length === 0 ? (
            <div className="flex flex-col items-center justify-center p-12 text-center rounded-3xl bg-neutral-900/40 border border-white/10 backdrop-blur-md my-8">
              <div className="p-4 rounded-full bg-white/5 border border-white/10 text-neutral-400 mb-4">
                <ImageOff className="w-8 h-8 text-neutral-400" />
              </div>
              <h3 className="text-lg font-bold text-white mb-1">No matching photos found</h3>
              <p className="text-sm text-neutral-400 max-w-sm mb-6 font-mono">
                Try loosening your search filters or clear your current query to view all photos.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                  setAspectFilter('all');
                }}
                className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-sm font-medium text-white transition-all shadow-md"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div id="gallery-grid" className={getGridClasses()}>
              {filteredPhotos.map((photo, index) => (
                <PhotoCard
                  key={photo.id}
                  photo={photo}
                  onOpenLightbox={(p) => setActivePhotoId(p.id)}
                  onToggleLike={handleToggleLike}
                  isLiked={likedPhotoIds.has(photo.id)}
                  priority={index < 4}
                  layoutMode={layoutMode}
                />
              ))}
            </div>
          )}
        </main>

        {/* Sleek Footer */}
        <footer className="relative z-10 border-t border-white/10 py-8 px-4 text-center text-xs font-mono text-neutral-400 bg-black/40 backdrop-blur-md">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
              <span>CSS Grid Photo Gallery · 4K Optical Matrix</span>
            </div>
            <div className="flex items-center gap-4 text-neutral-400">
              <span>{photos.length} Curated High-Res Captures</span>
              <span>•</span>
              <span>Full-Screen Overlay Enabled</span>
            </div>
          </div>
        </footer>
      </div>

      {/* FULL-SCREEN CAROUSEL OVERLAY (LIGHTBOX) */}
      {activePhotoId && (
        <LightboxCarousel
          photos={filteredPhotos.length > 0 ? filteredPhotos : photos}
          activePhotoId={activePhotoId}
          onClose={() => setActivePhotoId(null)}
          onSelectPhoto={(photo) => setActivePhotoId(photo.id)}
          onToggleLike={handleToggleLike}
          likedPhotoIds={likedPhotoIds}
        />
      )}

      {/* CUSTOM PHOTO UPLOAD MODAL */}
      <UploadModal
        isOpen={isUploadOpen}
        onClose={() => setIsUploadOpen(false)}
        onAddPhoto={handleAddPhoto}
      />
    </div>
  );
}
