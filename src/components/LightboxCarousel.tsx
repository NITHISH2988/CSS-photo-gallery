import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  X,
  Maximize,
  Minimize,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Play,
  Pause,
  Info,
  Download,
  Share2,
  Heart,
  Camera,
  MapPin,
  Calendar,
  Layers,
  Sparkles,
  Check
} from 'lucide-react';
import { Photo } from '../types';

interface LightboxCarouselProps {
  photos: Photo[];
  activePhotoId: string | null;
  onClose: () => void;
  onSelectPhoto: (photo: Photo) => void;
  onToggleLike: (id: string, e: React.MouseEvent) => void;
  likedPhotoIds: Set<string>;
}

export const LightboxCarousel: React.FC<LightboxCarouselProps> = ({
  photos,
  activePhotoId,
  onClose,
  onSelectPhoto,
  onToggleLike,
  likedPhotoIds
}) => {
  const currentIndex = photos.findIndex((p) => p.id === activePhotoId);
  const activePhoto = currentIndex >= 0 ? photos[currentIndex] : null;

  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [showInfo, setShowInfo] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);
  const [slideDirection, setSlideDirection] = useState<number>(0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const autoplayTimerRef = useRef<NodeJS.Timeout | null>(null);
  const thumbnailContainerRef = useRef<HTMLDivElement | null>(null);

  // Reset zoom on slide change
  useEffect(() => {
    setZoomLevel(1);
  }, [activePhotoId]);

  // Navigate next / prev
  const handlePrev = useCallback(() => {
    if (photos.length === 0) return;
    setSlideDirection(-1);
    const nextIdx = (currentIndex - 1 + photos.length) % photos.length;
    onSelectPhoto(photos[nextIdx]);
  }, [currentIndex, photos, onSelectPhoto]);

  const handleNext = useCallback(() => {
    if (photos.length === 0) return;
    setSlideDirection(1);
    const nextIdx = (currentIndex + 1) % photos.length;
    onSelectPhoto(photos[nextIdx]);
  }, [currentIndex, photos, onSelectPhoto]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!activePhoto) return;
      switch (e.key) {
        case 'ArrowLeft':
          handlePrev();
          break;
        case 'ArrowRight':
          handleNext();
          break;
        case 'Escape':
          onClose();
          break;
        case 'f':
        case 'F':
          toggleFullscreen();
          break;
        case 'i':
        case 'I':
          setShowInfo((prev) => !prev);
          break;
        case ' ':
          e.preventDefault();
          setIsPlaying((prev) => !prev);
          break;
        case '+':
        case '=':
          setZoomLevel((z) => Math.min(z + 0.5, 3));
          break;
        case '-':
        case '_':
          setZoomLevel((z) => Math.max(z - 0.5, 1));
          break;
        case '0':
          setZoomLevel(1);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePhoto, handlePrev, handleNext, onClose]);

  // Autoplay slideshow
  useEffect(() => {
    if (isPlaying) {
      autoplayTimerRef.current = setInterval(() => {
        handleNext();
      }, 4000);
    } else if (autoplayTimerRef.current) {
      clearInterval(autoplayTimerRef.current);
    }

    return () => {
      if (autoplayTimerRef.current) clearInterval(autoplayTimerRef.current);
    };
  }, [isPlaying, handleNext]);

  // Auto-scroll active thumbnail into view
  useEffect(() => {
    if (!thumbnailContainerRef.current) return;
    const activeThumb = thumbnailContainerRef.current.querySelector(
      `[data-thumb-id="${activePhotoId}"]`
    ) as HTMLElement;
    if (activeThumb) {
      activeThumb.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }, [activePhotoId]);

  // Fullscreen toggle
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
        setIsFullscreen(false);
      }
    }
  };

  // Copy shareable link
  const handleShare = async () => {
    if (!activePhoto) return;
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(activePhoto.url);
        setCopiedLink(true);
        setTimeout(() => setCopiedLink(false), 2000);
      }
    } catch {
      // Fallback
    }
  };

  // Download image
  const handleDownload = () => {
    if (!activePhoto) return;
    const a = document.createElement('a');
    a.href = activePhoto.url;
    a.download = `${activePhoto.title.toLowerCase().replace(/\s+/g, '-')}.jpg`;
    a.target = '_blank';
    a.rel = 'noreferrer';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  // Touch swipe support
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;

    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
    setTouchStartX(null);
  };

  if (!activePhoto) return null;

  const isLiked = likedPhotoIds.has(activePhoto.id);

  return (
    <div
      id="lightbox-carousel-overlay"
      className="fixed inset-0 z-50 flex flex-col justify-between bg-black/95 backdrop-blur-2xl text-white select-none overflow-hidden"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Background ambient gradient flare */}
      <div className="absolute inset-0 bg-scanlines opacity-30 pointer-events-none" />
      <div 
        className="absolute inset-0 opacity-20 pointer-events-none transition-all duration-700"
        style={{
          background: activePhoto.colorPalette 
            ? `radial-gradient(circle at 50% 40%, ${activePhoto.colorPalette[0]}33 0%, ${activePhoto.colorPalette[1] || activePhoto.colorPalette[0]}15 45%, transparent 75%)`
            : 'radial-gradient(circle at 50% 40%, rgba(6, 182, 212, 0.2) 0%, transparent 70%)'
        }}
      />

      {/* TOP BAR: Navigation, Metadata, and Utility Buttons */}
      <header className="relative z-30 flex items-center justify-between px-4 py-3 sm:px-6 sm:py-4 bg-gradient-to-b from-black/80 via-black/40 to-transparent">
        {/* Left: Index Counter & Photo Title */}
        <div className="flex items-center gap-3 md:gap-4">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-mono text-cyan-300">
            <span>{String(currentIndex + 1).padStart(2, '0')}</span>
            <span className="text-neutral-500">/</span>
            <span>{String(photos.length).padStart(2, '0')}</span>
          </div>

          <div className="hidden sm:block">
            <h2 className="text-sm md:text-base font-semibold text-white truncate max-w-xs md:max-w-md">
              {activePhoto.title}
            </h2>
            <p className="text-[11px] text-neutral-400 font-mono">
              {activePhoto.category} · {activePhoto.author.name}
            </p>
          </div>
        </div>

        {/* Right: Quick Action Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Autoplay Slideshow */}
          <button
            id="lightbox-play-btn"
            type="button"
            aria-label={isPlaying ? 'Pause slideshow' : 'Start slideshow'}
            onClick={() => setIsPlaying(!isPlaying)}
            className={`p-2 rounded-full border transition-all duration-200 ${
              isPlaying
                ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300'
                : 'bg-white/10 border-white/15 text-neutral-300 hover:text-white hover:bg-white/20'
            }`}
            title="Autoplay Slideshow (Space)"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>

          {/* Zoom controls */}
          <div className="hidden md:flex items-center bg-white/10 backdrop-blur-md rounded-full border border-white/15 p-0.5">
            <button
              id="lightbox-zoom-out"
              type="button"
              aria-label="Zoom out"
              disabled={zoomLevel <= 1}
              onClick={() => setZoomLevel((z) => Math.max(z - 0.5, 1))}
              className="p-1.5 text-neutral-300 hover:text-white disabled:opacity-30 transition-colors"
              title="Zoom out (-)"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="px-2 text-[11px] font-mono text-cyan-300 min-w-[38px] text-center">
              {Math.round(zoomLevel * 100)}%
            </span>
            <button
              id="lightbox-zoom-in"
              type="button"
              aria-label="Zoom in"
              disabled={zoomLevel >= 3}
              onClick={() => setZoomLevel((z) => Math.min(z + 0.5, 3))}
              className="p-1.5 text-neutral-300 hover:text-white disabled:opacity-30 transition-colors"
              title="Zoom in (+)"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            {zoomLevel > 1 && (
              <button
                type="button"
                aria-label="Reset zoom"
                onClick={() => setZoomLevel(1)}
                className="p-1.5 text-neutral-400 hover:text-white border-l border-white/10 transition-colors"
                title="Reset zoom (0)"
              >
                <RotateCcw className="w-3 h-3" />
              </button>
            )}
          </div>

          {/* EXIF Information Toggle */}
          <button
            id="lightbox-info-btn"
            type="button"
            aria-label="Toggle camera details"
            onClick={() => setShowInfo(!showInfo)}
            className={`p-2 rounded-full border transition-all duration-200 ${
              showInfo
                ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300'
                : 'bg-white/10 border-white/15 text-neutral-300 hover:text-white hover:bg-white/20'
            }`}
            title="Photo Info & EXIF (I)"
          >
            <Info className="w-4 h-4" />
          </button>

          {/* Like Button */}
          <button
            id="lightbox-like-btn"
            type="button"
            aria-label="Like photo"
            onClick={(e) => onToggleLike(activePhoto.id, e)}
            className={`p-2 rounded-full border transition-all duration-200 ${
              isLiked
                ? 'bg-rose-500/20 border-rose-500 text-rose-400'
                : 'bg-white/10 border-white/15 text-neutral-300 hover:text-white hover:bg-white/20'
            }`}
            title="Like photo"
          >
            <Heart className={`w-4 h-4 ${isLiked ? 'fill-rose-500 text-rose-500' : ''}`} />
          </button>

          {/* Share */}
          <button
            id="lightbox-share-btn"
            type="button"
            aria-label="Share photo"
            onClick={handleShare}
            className="p-2 rounded-full bg-white/10 border border-white/15 text-neutral-300 hover:text-white hover:bg-white/20 transition-colors relative"
            title="Copy image link"
          >
            {copiedLink ? <Check className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4" />}
          </button>

          {/* Download */}
          <button
            id="lightbox-download-btn"
            type="button"
            aria-label="Download photo"
            onClick={handleDownload}
            className="hidden sm:inline-flex p-2 rounded-full bg-white/10 border border-white/15 text-neutral-300 hover:text-white hover:bg-white/20 transition-colors"
            title="Download full resolution"
          >
            <Download className="w-4 h-4" />
          </button>

          {/* Fullscreen Toggle */}
          <button
            id="lightbox-fullscreen-btn"
            type="button"
            aria-label="Toggle fullscreen"
            onClick={toggleFullscreen}
            className="hidden md:inline-flex p-2 rounded-full bg-white/10 border border-white/15 text-neutral-300 hover:text-white hover:bg-white/20 transition-colors"
            title="Toggle fullscreen (F)"
          >
            {isFullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
          </button>

          {/* Close Lightbox */}
          <button
            id="lightbox-close-btn"
            type="button"
            aria-label="Close lightbox"
            onClick={onClose}
            className="p-2 ml-1 rounded-full bg-rose-500/20 border border-rose-500/40 text-rose-300 hover:bg-rose-500/40 hover:text-white transition-all"
            title="Close (Esc)"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* MAIN CAROUSEL STAGE */}
      <div className="relative flex-1 flex items-center justify-center p-2 sm:p-6 overflow-hidden">
        {/* Navigation Arrow - Left */}
        <button
          id="lightbox-prev-arrow"
          type="button"
          aria-label="Previous photo"
          onClick={(e) => {
            e.stopPropagation();
            handlePrev();
          }}
          className="absolute left-3 sm:left-6 z-30 p-3 sm:p-4 rounded-full bg-black/60 backdrop-blur-xl border border-white/20 text-neutral-200 hover:text-white hover:border-cyan-400 hover:bg-black/80 transition-all duration-200 transform hover:-translate-x-1 shadow-2xl"
          title="Previous (Left Arrow)"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        {/* Animated Image Canvas */}
        <div className="relative w-full h-full max-h-[78vh] flex items-center justify-center">
          <AnimatePresence initial={false} custom={slideDirection} mode="wait">
            <motion.div
              key={activePhoto.id}
              custom={slideDirection}
              initial={{ opacity: 0, x: slideDirection > 0 ? 80 : -80, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: slideDirection > 0 ? -80 : 80, scale: 0.96 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="relative max-w-full max-h-full flex items-center justify-center overflow-hidden"
              onDoubleClick={() => setZoomLevel((z) => (z === 1 ? 2 : 1))}
            >
              <img
                src={activePhoto.url}
                alt={activePhoto.title}
                style={{
                  transform: `scale(${zoomLevel})`,
                  transition: 'transform 0.25s ease-out',
                  cursor: zoomLevel > 1 ? 'grab' : 'zoom-in'
                }}
                className="max-h-[76vh] max-w-[92vw] object-contain rounded-xl shadow-2xl ring-1 ring-white/10"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Arrow - Right */}
        <button
          id="lightbox-next-arrow"
          type="button"
          aria-label="Next photo"
          onClick={(e) => {
            e.stopPropagation();
            handleNext();
          }}
          className="absolute right-3 sm:right-6 z-30 p-3 sm:p-4 rounded-full bg-black/60 backdrop-blur-xl border border-white/20 text-neutral-200 hover:text-white hover:border-cyan-400 hover:bg-black/80 transition-all duration-200 transform hover:translate-x-1 shadow-2xl"
          title="Next (Right Arrow)"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* SIDEBAR: EXIF & Details Drawer */}
        <AnimatePresence>
          {showInfo && (
            <motion.aside
              initial={{ opacity: 0, x: 300 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 300 }}
              transition={{ duration: 0.25 }}
              className="absolute right-4 top-4 bottom-4 w-80 md:w-96 bg-neutral-950/90 backdrop-blur-xl border border-white/15 rounded-2xl p-5 z-40 overflow-y-auto shadow-2xl flex flex-col justify-between"
            >
              <div className="space-y-5">
                {/* Header */}
                <div className="flex items-center justify-between pb-3 border-b border-white/10">
                  <div className="flex items-center gap-2 text-cyan-400">
                    <Sparkles className="w-4 h-4" />
                    <span className="text-xs font-mono tracking-wider uppercase font-semibold">
                      Technical Specs
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowInfo(false)}
                    className="p-1 rounded-lg text-neutral-400 hover:text-white hover:bg-white/10"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Title & Author */}
                <div>
                  <h3 className="text-lg font-bold text-white leading-tight mb-1">
                    {activePhoto.title}
                  </h3>
                  <div className="flex items-center gap-2 mt-2">
                    {activePhoto.author.avatarUrl && (
                      <img
                        src={activePhoto.author.avatarUrl}
                        alt={activePhoto.author.name}
                        className="w-6 h-6 rounded-full border border-white/20"
                      />
                    )}
                    <span className="text-xs text-neutral-300 font-medium">
                      {activePhoto.author.name}
                    </span>
                    <span className="text-[11px] font-mono text-neutral-500">
                      {activePhoto.author.handle}
                    </span>
                  </div>
                </div>

                {/* EXIF Grid */}
                {activePhoto.cameraInfo && (
                  <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-2.5">
                    <div className="flex items-center gap-2 text-xs font-semibold text-neutral-300 mb-1">
                      <Camera className="w-3.5 h-3.5 text-cyan-400" />
                      <span>{activePhoto.cameraInfo.camera}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-[11px] font-mono text-neutral-400">
                      <div className="bg-black/40 p-2 rounded border border-white/5">
                        <span className="text-neutral-500 block text-[10px]">LENS</span>
                        {activePhoto.cameraInfo.lens}
                      </div>
                      <div className="bg-black/40 p-2 rounded border border-white/5">
                        <span className="text-neutral-500 block text-[10px]">APERTURE</span>
                        {activePhoto.cameraInfo.aperture}
                      </div>
                      <div className="bg-black/40 p-2 rounded border border-white/5">
                        <span className="text-neutral-500 block text-[10px]">SHUTTER</span>
                        {activePhoto.cameraInfo.shutter}
                      </div>
                      <div className="bg-black/40 p-2 rounded border border-white/5">
                        <span className="text-neutral-500 block text-[10px]">ISO</span>
                        {activePhoto.cameraInfo.iso}
                      </div>
                    </div>
                  </div>
                )}

                {/* Metadata List */}
                <div className="space-y-2 text-xs text-neutral-300 font-mono">
                  {activePhoto.location && (
                    <div className="flex items-center justify-between py-1.5 border-b border-white/5">
                      <span className="text-neutral-500 flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-cyan-400" /> Location
                      </span>
                      <span>{activePhoto.location}</span>
                    </div>
                  )}
                  <div className="flex items-center justify-between py-1.5 border-b border-white/5">
                    <span className="text-neutral-500 flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-cyan-400" /> Captured
                    </span>
                    <span>{activePhoto.date}</span>
                  </div>
                  <div className="flex items-center justify-between py-1.5 border-b border-white/5">
                    <span className="text-neutral-500 flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-cyan-400" /> Resolution
                    </span>
                    <span>{activePhoto.resolution}</span>
                  </div>
                </div>

                {/* Color Palette */}
                {activePhoto.colorPalette && (
                  <div>
                    <span className="text-[11px] font-mono text-neutral-500 block mb-2">
                      CHROMATIC COLOR HARMONY
                    </span>
                    <div className="flex rounded-lg overflow-hidden h-6 border border-white/10">
                      {activePhoto.colorPalette.map((color, i) => (
                        <div
                          key={i}
                          className="flex-1 transition-transform hover:scale-110 relative group"
                          style={{ backgroundColor: color }}
                          title={color}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* Tags */}
                <div>
                  <span className="text-[11px] font-mono text-neutral-500 block mb-2">
                    CATEGORIES & TAGS
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {activePhoto.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-white/10 border border-white/10 text-neutral-300"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Keyboard shortcuts hint */}
              <div className="pt-4 mt-4 border-t border-white/10 text-[10px] font-mono text-neutral-500 flex items-center justify-between">
                <span>Navigate: ← / →</span>
                <span>Zoom: + / -</span>
                <span>Close: ESC</span>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>
      </div>

      {/* BOTTOM FILMSTRIP THUMBNAIL CAROUSEL */}
      <footer className="relative z-30 px-4 py-3 bg-gradient-to-t from-black/90 via-black/50 to-transparent">
        <div
          ref={thumbnailContainerRef}
          className="flex items-center gap-2 overflow-x-auto py-1 px-2 no-scrollbar max-w-5xl mx-auto"
        >
          {photos.map((p, idx) => {
            const isActive = p.id === activePhoto.id;
            return (
              <button
                key={p.id}
                data-thumb-id={p.id}
                type="button"
                onClick={() => onSelectPhoto(p)}
                className={`relative flex-shrink-0 w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden transition-all duration-300 ${
                  isActive
                    ? 'ring-2 ring-cyan-400 scale-105 opacity-100 shadow-lg shadow-cyan-500/20'
                    : 'opacity-40 hover:opacity-80 hover:scale-100'
                }`}
              >
                <img
                  src={p.thumbnailUrl}
                  alt={p.title}
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-1 right-1 text-[9px] font-mono px-1 rounded bg-black/70 text-white">
                  {idx + 1}
                </span>
              </button>
            );
          })}
        </div>
      </footer>
    </div>
  );
};
