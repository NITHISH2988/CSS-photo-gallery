import React, { useState } from 'react';
import { X, Upload, Image as ImageIcon, Link as LinkIcon, Sparkles } from 'lucide-react';
import { Photo } from '../types';

interface UploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddPhoto: (photo: Photo) => void;
}

export const UploadModal: React.FC<UploadModalProps> = ({ isOpen, onClose, onAddPhoto }) => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Cyberpunk');
  const [imageUrl, setImageUrl] = useState('');
  const [authorName, setAuthorName] = useState('Creator');
  const [aspectRatio, setAspectRatio] = useState<'landscape' | 'portrait' | 'square' | 'wide'>('landscape');
  const [tagsInput, setTagsInput] = useState('New, Photography');
  const [dragActive, setDragActive] = useState(false);
  const [filePreview, setFilePreview] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setFilePreview(event.target.result as string);
          setImageUrl(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setFilePreview(event.target.result as string);
          setImageUrl(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalUrl = filePreview || imageUrl;
    if (!finalUrl) return;

    const newPhoto: Photo = {
      id: `photo-custom-${Date.now()}`,
      title: title.trim() || 'Untitled Capture',
      category,
      url: finalUrl,
      thumbnailUrl: finalUrl,
      aspectRatio,
      colSpan: aspectRatio === 'wide' || aspectRatio === 'landscape' ? 2 : 1,
      rowSpan: aspectRatio === 'portrait' ? 2 : 1,
      author: {
        name: authorName.trim() || 'Anonymous',
        handle: `@${(authorName.trim() || 'user').toLowerCase().replace(/\s+/g, '')}`
      },
      date: new Date().toISOString().split('T')[0],
      cameraInfo: {
        camera: 'Custom Optical Sensor',
        lens: '50mm Standard',
        iso: '100',
        aperture: 'f/2.8',
        shutter: '1/250s',
        focalLength: '50mm'
      },
      tags: tagsInput.split(',').map((t) => t.trim()).filter(Boolean),
      likes: 0,
      resolution: '4000 × 3000',
      colorPalette: ['#00F0FF', '#3B82F6', '#1E293B', '#F43F5E']
    };

    onAddPhoto(newPhoto);
    onClose();
    setTitle('');
    setImageUrl('');
    setFilePreview(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl">
      <div className="relative w-full max-w-lg rounded-3xl bg-neutral-950/90 border border-white/20 p-6 shadow-2xl text-white">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-5">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-cyan-400" />
            <h2 className="text-lg font-bold">Add Photo to Gallery</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-neutral-400 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Drag & drop upload area */}
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragActive(true);
            }}
            onDragLeave={() => setDragActive(false)}
            onDrop={handleDrop}
            className={`relative border-2 border-dashed rounded-2xl p-6 text-center transition-all cursor-pointer ${
              dragActive
                ? 'border-cyan-400 bg-cyan-950/30'
                : filePreview
                ? 'border-white/20 bg-black/40'
                : 'border-white/15 bg-white/5 hover:border-white/30'
            }`}
          >
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
            />
            {filePreview ? (
              <div className="relative w-full h-32 rounded-xl overflow-hidden">
                <img
                  src={filePreview}
                  alt="Preview"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center text-xs font-mono text-cyan-300">
                  Click or drag to change image
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-2">
                <div className="p-3 rounded-full bg-white/10 text-cyan-400">
                  <Upload className="w-5 h-5" />
                </div>
                <p className="text-sm font-medium">Drag & drop photo or browse files</p>
                <p className="text-xs text-neutral-500 font-mono">PNG, JPG, WEBP up to 10MB</p>
              </div>
            )}
          </div>

          {/* Or Image URL Input */}
          <div>
            <label className="block text-xs font-mono text-neutral-400 mb-1.5 flex items-center gap-1">
              <LinkIcon className="w-3 h-3 text-cyan-400" /> Image URL (Optional)
            </label>
            <input
              type="url"
              placeholder="https://images.unsplash.com/..."
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl bg-black/50 border border-white/10 text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:border-cyan-400 font-sans"
            />
          </div>

          {/* Title & Author */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-mono text-neutral-400 mb-1.5">Title</label>
              <input
                type="text"
                placeholder="Cyberpunk Monolith"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                className="w-full px-3.5 py-2 rounded-xl bg-black/50 border border-white/10 text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:border-cyan-400"
              />
            </div>
            <div>
              <label className="block text-xs font-mono text-neutral-400 mb-1.5">Photographer</label>
              <input
                type="text"
                placeholder="Alex Vex"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-black/50 border border-white/10 text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:border-cyan-400"
              />
            </div>
          </div>

          {/* Category & Aspect Ratio */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-mono text-neutral-400 mb-1.5">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-black/50 border border-white/10 text-sm text-white focus:outline-none focus:border-cyan-400 font-sans"
              >
                <option value="Cyberpunk">Cyberpunk</option>
                <option value="3D & CGI">3D & CGI</option>
                <option value="Architecture">Architecture</option>
                <option value="Night Neon">Night Neon</option>
                <option value="Abstract">Abstract</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-mono text-neutral-400 mb-1.5">Aspect Ratio</label>
              <select
                value={aspectRatio}
                onChange={(e) => setAspectRatio(e.target.value as any)}
                className="w-full px-3 py-2 rounded-xl bg-black/50 border border-white/10 text-sm text-white focus:outline-none focus:border-cyan-400 font-sans"
              >
                <option value="landscape">Landscape (4:3)</option>
                <option value="portrait">Portrait (3:4)</option>
                <option value="square">Square (1:1)</option>
                <option value="wide">Ultra-wide (16:9)</option>
              </select>
            </div>
          </div>

          {/* Submit Buttons */}
          <div className="flex items-center justify-end gap-3 pt-3 border-t border-white/10">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-full border border-white/15 text-sm text-neutral-300 hover:bg-white/10"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!filePreview && !imageUrl}
              className="px-6 py-2 rounded-full bg-cyan-500 hover:bg-cyan-400 text-black font-semibold text-sm shadow-lg shadow-cyan-500/20 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
            >
              Add to Grid
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
