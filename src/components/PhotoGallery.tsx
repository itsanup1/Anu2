import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Expand, Image as ImageIcon } from 'lucide-react';
import {
  anuWorldConfig,
  type GalleryPhoto,
  type PhotoAspect,
} from '../config/anuWorldConfig';
import { PhotoLightbox } from './PhotoLightbox';
import { SectionHeader } from './SectionHeader';

const ASPECT_CLASSES: Record<PhotoAspect, string> = {
  portrait: 'aspect-[4/5]',
  landscape: 'aspect-[4/3]',
  tall: 'aspect-[3/4]',
  wide: 'aspect-[16/10]',
};

interface GalleryCardProps {
  photo: GalleryPhoto;
  index: number;
  isMissing: boolean;
  onImageError: (id: string) => void;
  onImageLoad: (id: string) => void;
  onOpen: (index: number) => void;
  layoutClass: string;
}

const GalleryCard: React.FC<GalleryCardProps> = ({
  photo,
  index,
  isMissing,
  onImageError,
  onImageLoad,
  onOpen,
  layoutClass,
}) => {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.75,
        delay: Math.min((index % 3) * 0.08, 0.24),
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`group flex flex-col ${layoutClass}`}
    >
      <button
        type="button"
        onClick={() => onOpen(index)}
        aria-label={`Open ${photo.title}: ${photo.alt}`}
        className="relative w-full text-left bg-[#FFFCF7] p-2.5 sm:p-3.5 border border-[#57443F]/10 shadow-[var(--shadow-polaroid)] transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-[0_20px_42px_-16px_rgba(87,68,63,0.22)] cursor-pointer rounded-[2px]"
      >
        <div
          className={`relative w-full overflow-hidden bg-[#F3EAE0] ${ASPECT_CLASSES[photo.aspect]}`}
        >
          {!isMissing ? (
            <img
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
              decoding="async"
              onError={() => onImageError(photo.id)}
              onLoad={() => onImageLoad(photo.id)}
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center border border-dashed border-[#57443F]/20 bg-[#F7F0E8]">
              <ImageIcon className="w-5 h-5 text-[#C98C91] mb-2.5" strokeWidth={1.4} />
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#80515B]">
                {photo.title}
              </span>
              <span className="mt-1.5 font-editorial italic text-lg text-[#57443F]">
                Frame ready
              </span>
              <span className="mt-1 text-[11px] text-[#7C6862]">
                {photo.id}.jpg
              </span>
            </div>
          )}

          {/* Subtle hover overlay */}
          <div className="pointer-events-none absolute inset-0 bg-[#57443F]/0 group-hover:bg-[#57443F]/10 transition-colors duration-400 flex items-end justify-end p-3">
            <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 inline-flex items-center gap-1.5 rounded-full bg-[#FFFCF7]/92 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-[#57443F] shadow-sm">
              <Expand className="w-3 h-3" />
              View
            </span>
          </div>
        </div>

        {/* Fine-art print caption strip */}
        <div className="pt-3 pb-1 px-0.5 flex items-baseline justify-between gap-3">
          <div>
            <span className="font-editorial text-lg text-[#57443F]">
              {photo.title}
            </span>
            <p className="font-hand text-base text-[#7C6862] leading-snug">
              {photo.note}
            </p>
          </div>
          <span className="text-[10px] uppercase tracking-[0.2em] text-[#C98C91] shrink-0">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>
      </button>
    </motion.figure>
  );
};

// Carefully curated asymmetrical grid placement per plate index (editorial exhibition rhythm)
const EDITORIAL_SPANS: string[] = [
  'md:col-span-7', // Plate I — large portrait lead
  'md:col-span-5 md:mt-14', // Plate II — staggered landscape
  'md:col-span-4 md:mt-6', // Plate III — tall
  'md:col-span-4 md:mt-20', // Plate IV — smaller offset portrait
  'md:col-span-4', // Plate V — balanced right
  'md:col-span-5 md:mt-10', // Plate VI — medium portrait
  'md:col-span-3 md:mt-24', // Plate VII — intimate small landscape
  'md:col-span-4', // Plate VIII — closing tall anchor
];

export const PhotoGallery: React.FC = () => {
  const { gallery } = anuWorldConfig;
  const [selectedChapter, setSelectedChapter] = useState<string>('all');
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});
  const [loadedIds, setLoadedIds] = useState<Record<string, boolean>>({});
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const handleImageError = (id: string) => {
    setFailedIds((prev) => ({ ...prev, [id]: true }));
  };

  const handleImageLoad = (id: string) => {
    setLoadedIds((prev) => ({ ...prev, [id]: true }));
  };

  const filteredPhotos = useMemo(() => {
    if (selectedChapter === 'all') return gallery.photos;
    return gallery.photos.filter((p) => p.chapter === selectedChapter);
  }, [gallery.photos, selectedChapter]);

  const allMissing =
    gallery.photos.length === 0 ||
    (Object.keys(failedIds).length === gallery.photos.length &&
      Object.keys(loadedIds).length === 0);

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="relative py-20 sm:py-28 px-5 sm:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <SectionHeader
            number={gallery.sectionNumber}
            label={gallery.sectionLabel}
            title={gallery.title}
            subtitle={gallery.intro}
            headingId="gallery-heading"
          />

          {/* Chapter Filter Tabs */}
          <nav
            aria-label="Exhibition chapters"
            className="flex flex-wrap gap-2"
          >
            <button
              type="button"
              onClick={() => setSelectedChapter('all')}
              className={`px-3.5 py-1.5 rounded-full text-xs tracking-wide border transition-colors cursor-pointer ${
                selectedChapter === 'all'
                  ? 'bg-[#80515B] text-[#FFFCF7] border-[#80515B]'
                  : 'bg-transparent text-[#7C6862] border-[#57443F]/18 hover:border-[#80515B]/50'
              }`}
            >
              All plates
            </button>
            {gallery.chapters.map((chapter) => (
              <button
                key={chapter}
                type="button"
                onClick={() => setSelectedChapter(chapter)}
                className={`px-3.5 py-1.5 rounded-full text-xs tracking-wide border transition-colors cursor-pointer ${
                  selectedChapter === chapter
                    ? 'bg-[#80515B] text-[#FFFCF7] border-[#80515B]'
                    : 'bg-transparent text-[#7C6862] border-[#57443F]/18 hover:border-[#80515B]/50'
                }`}
              >
                {chapter}
              </button>
            ))}
          </nav>
        </div>

        {/* Curatorial Empty/Pending Prints Banner when no local images are added yet */}
        {allMissing && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-10 p-6 sm:p-7 rounded-[3px] bg-[#FFFCF7] border border-[#C98C91]/35 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div>
              <p className="font-editorial text-xl text-[#57443F]">
                {gallery.emptyStateTitle}
              </p>
              <p className="mt-1 text-sm text-[#7C6862]">
                {gallery.emptyStateDescription}
              </p>
            </div>
            <span className="font-hand text-lg text-[#80515B] shrink-0">
              Your real photos belong here ♡
            </span>
          </motion.div>
        )}

        {/* Asymmetrical Editorial Gallery Grid */}
        {selectedChapter === 'all' ? (
          <div className="mt-14 space-y-20">
            {gallery.chapters.map((chapter) => {
              const chapterItems = gallery.photos
                .map((photo, globalIndex) => ({ photo, globalIndex }))
                .filter(({ photo }) => photo.chapter === chapter);

              if (chapterItems.length === 0) return null;

              return (
                <div key={chapter}>
                  <div className="flex items-center gap-4 mb-8">
                    <span className="font-editorial italic text-xl sm:text-2xl text-[#80515B]">
                      {chapter}
                    </span>
                    <div className="flex-1 h-px bg-[#57443F]/12" aria-hidden="true" />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-start">
                    {chapterItems.map(({ photo, globalIndex }) => (
                      <GalleryCard
                        key={photo.id}
                        photo={photo}
                        index={globalIndex}
                        isMissing={Boolean(failedIds[photo.id])}
                        onImageError={handleImageError}
                        onImageLoad={handleImageLoad}
                        onOpen={(idx) => setLightboxIndex(idx)}
                        layoutClass={
                          EDITORIAL_SPANS[globalIndex] ?? 'md:col-span-6'
                        }
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
            {filteredPhotos.map((photo) => {
              const globalIndex = gallery.photos.findIndex(
                (p) => p.id === photo.id,
              );
              return (
                <GalleryCard
                  key={photo.id}
                  photo={photo}
                  index={globalIndex}
                  isMissing={Boolean(failedIds[photo.id])}
                  onImageError={handleImageError}
                  onImageLoad={handleImageLoad}
                  onOpen={(idx) => setLightboxIndex(idx)}
                  layoutClass=""
                />
              );
            })}
          </div>
        )}
      </div>

      {/* Immersive Lightbox */}
      <PhotoLightbox
        photos={gallery.photos}
        activeIndex={lightboxIndex}
        failedIds={failedIds}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(next) => setLightboxIndex(next)}
      />
    </section>
  );
};
