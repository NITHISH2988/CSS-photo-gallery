import React from 'react';
import {
  Grid3X3,
  LayoutGrid,
  Columns2,
  Columns3,
  Columns4,
  Search,
  SlidersHorizontal,
  Plus,
  Sparkles,
  Layers
} from 'lucide-react';
import { GridColumns, AspectRatioFilter, SortOption } from '../types';

interface GalleryHeaderProps {
  categories: readonly string[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  layoutMode: GridColumns;
  onChangeLayoutMode: (mode: GridColumns) => void;
  aspectFilter: AspectRatioFilter;
  onChangeAspectFilter: (filter: AspectRatioFilter) => void;
  sortOption: SortOption;
  onChangeSortOption: (sort: SortOption) => void;
  totalPhotos: number;
  filteredCount: number;
  onOpenUpload: () => void;
}

export const GalleryHeader: React.FC<GalleryHeaderProps> = ({
  categories,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  layoutMode,
  onChangeLayoutMode,
  aspectFilter,
  onChangeAspectFilter,
  sortOption,
  onChangeSortOption,
  totalPhotos,
  filteredCount,
  onOpenUpload
}) => {
  return (
    <header className="relative z-10 w-full pt-10 pb-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Top Brand Bar & Title matching the reference aesthetic */}
      <div className="flex flex-col items-center text-center mb-8">
        {/* Monospace Badge & Specular Tag */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/15 backdrop-blur-md mb-4 shadow-inner">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_8px_#22d3ee]" />
          <span className="text-xs font-mono tracking-widest uppercase text-neutral-300">
            CSS GRID · MATRIX LIGHTBOX
          </span>
          <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-white/10 text-cyan-300">
            v2.4
          </span>
        </div>

        {/* Primary Headline with Chromatic Dispersion Glow */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white mb-3">
          <span className="text-chromatic">PHOTO</span>{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-400">
            GALLERY
          </span>
        </h1>

        <p className="text-sm sm:text-base text-neutral-400 max-w-xl font-normal leading-relaxed">
          Curated visual collection rendered in high-density responsive CSS Grid. Hover to zoom, click for full-screen carousel overlay.
        </p>

        {/* Pill Action Button matching the uploaded image's "Choose File / STL FILES ONLY" aesthetic */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <button
            id="header-upload-btn"
            type="button"
            onClick={onOpenUpload}
            className="group relative inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 hover:border-cyan-400/80 text-sm font-medium text-white shadow-lg backdrop-blur-xl transition-all duration-300 hover:scale-105 active:scale-95 glow-cyan"
          >
            <Plus className="w-4 h-4 text-cyan-400 group-hover:rotate-90 transition-transform duration-300" />
            <span>Add Custom Photo</span>
          </button>
          
          <div className="text-[11px] font-mono tracking-wider text-neutral-400 px-3 py-2">
            .{filteredCount} ITEMS ACTIVE
          </div>
        </div>
      </div>

      {/* FILTER CONTROLS BAR */}
      <div className="space-y-4">
        {/* Category Pills Slider */}
        <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-2 no-scrollbar">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => onSelectCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-all duration-200 border ${
                  isSelected
                    ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200 shadow-[0_0_15px_rgba(6,182,212,0.25)]'
                    : 'bg-white/5 border-white/10 text-neutral-400 hover:text-white hover:bg-white/10 hover:border-white/20'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Secondary Toolbar: Search, Layout Modes, Aspect Ratio, Sorting */}
        <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl">
          {/* Search Box */}
          <div className="relative flex-1 min-w-[200px] max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
            <input
              id="gallery-search-input"
              type="text"
              placeholder="Search by title, tags, camera, location..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-black/40 border border-white/10 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all font-sans"
            />
          </div>

          {/* Right Controls: Layout Buttons & Sort Dropdown */}
          <div className="flex items-center gap-2 flex-wrap">
            {/* Aspect Ratio Filter */}
            <div className="flex items-center bg-black/40 rounded-xl border border-white/10 p-1">
              {(['all', 'landscape', 'portrait', 'square'] as AspectRatioFilter[]).map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => onChangeAspectFilter(filter)}
                  className={`px-2.5 py-1 rounded-lg text-xs capitalize font-medium transition-colors ${
                    aspectFilter === filter
                      ? 'bg-white/15 text-cyan-300 font-semibold'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>

            {/* Layout Mode Switcher */}
            <div className="hidden sm:flex items-center bg-black/40 rounded-xl border border-white/10 p-1">
              <button
                type="button"
                aria-label="Bento layout"
                onClick={() => onChangeLayoutMode('bento')}
                className={`p-1.5 rounded-lg transition-colors ${
                  layoutMode === 'bento'
                    ? 'bg-white/15 text-cyan-300 shadow-sm'
                    : 'text-neutral-400 hover:text-white'
                }`}
                title="Bento Grid"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="2 Columns"
                onClick={() => onChangeLayoutMode('2')}
                className={`p-1.5 rounded-lg transition-colors ${
                  layoutMode === '2'
                    ? 'bg-white/15 text-cyan-300 shadow-sm'
                    : 'text-neutral-400 hover:text-white'
                }`}
                title="2 Columns"
              >
                <Columns2 className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="3 Columns"
                onClick={() => onChangeLayoutMode('3')}
                className={`p-1.5 rounded-lg transition-colors ${
                  layoutMode === '3'
                    ? 'bg-white/15 text-cyan-300 shadow-sm'
                    : 'text-neutral-400 hover:text-white'
                }`}
                title="3 Columns"
              >
                <Columns3 className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="4 Columns"
                onClick={() => onChangeLayoutMode('4')}
                className={`p-1.5 rounded-lg transition-colors ${
                  layoutMode === '4'
                    ? 'bg-white/15 text-cyan-300 shadow-sm'
                    : 'text-neutral-400 hover:text-white'
                }`}
                title="4 Columns"
              >
                <Columns4 className="w-4 h-4" />
              </button>
            </div>

            {/* Sort Dropdown */}
            <select
              id="gallery-sort-select"
              value={sortOption}
              onChange={(e) => onChangeSortOption(e.target.value as SortOption)}
              className="bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-xs font-mono text-neutral-300 focus:outline-none focus:border-cyan-400 cursor-pointer"
            >
              <option value="featured">Sort: Featured</option>
              <option value="popular">Sort: Most Liked</option>
              <option value="newest">Sort: Newest</option>
              <option value="title">Sort: Title (A-Z)</option>
            </select>
          </div>
        </div>
      </div>
    </header>
  );
};
