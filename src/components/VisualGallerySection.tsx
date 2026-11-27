import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, X, Maximize2 } from 'lucide-react';
import { GALLERY_PHOTOS } from '../data/albumData';
import { TornRedGalleryBacking } from './TornEdges';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { ScrollHalftoneCluster } from './ScrollHalftoneCluster';

export function VisualGallerySection() {
  // Center index rotates smoothly among the 3 editorial photos
  const [centerIndex, setCenterIndex] = useState(1);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useBodyScrollLock(lightboxIndex !== null);

  const total = GALLERY_PHOTOS.length;
  const leftIndex = (centerIndex - 1 + total) % total;
  const rightIndex = (centerIndex + 1) % total;

  const handlePrev = () => setCenterIndex((prev) => (prev - 1 + total) % total);
  const handleNext = () => setCenterIndex((prev) => (prev + 1) % total);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowLeft')
        setLightboxIndex((i) => (i === null ? null : (i - 1 + total) % total));
      if (e.key === 'ArrowRight')
        setLightboxIndex((i) => (i === null ? null : (i + 1) % total));
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, total]);

  const leftPhoto = GALLERY_PHOTOS[leftIndex];
  const centerPhoto = GALLERY_PHOTOS[centerIndex];
  const rightPhoto = GALLERY_PHOTOS[rightIndex];

  return (
    <section
      id="visual"
      className="relative z-10 mx-auto max-w-[1320px] px-4 py-16 sm:px-8 md:px-10 md:py-24"
    >
      {/* Scroll-reactive gray halftone cluster at bottom-left matching PC */}
      <ScrollHalftoneCluster
        direction="left"
        className="absolute -bottom-12 left-8 h-72 w-72 md:h-96 md:w-96"
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-[1160px]"
      >
        <h2 className="font-display-wide text-2xl font-bold tracking-tight text-[#111111] sm:text-3xl md:text-[32px]">
          VISUAL GALLERY
        </h2>
      </motion.div>

      {/* Carousel Stage matching PC 3-panel torn red paper composition */}
      <div className="relative mx-auto mt-8 flex max-w-[1280px] items-center justify-center gap-2 sm:gap-5 md:mt-10">
        {/* Left Navigation Arrow */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous visual photo"
          className="z-20 flex h-10 w-10 shrink-0 items-center justify-center text-[#111111] transition-transform duration-150 hover:-translate-x-1 hover:text-[#E60012] focus-visible:outline-2 focus-visible:outline-[#E60012]"
        >
          <ChevronLeft className="h-6 w-6" strokeWidth={2} />
        </button>

        {/* Continuous Torn Red Paper Backdrop + 3 Photo Frames */}
        <div className="relative flex w-full max-w-[1140px] items-center justify-center px-4 py-8 sm:px-10 sm:py-12">
          <TornRedGalleryBacking className="pointer-events-none absolute inset-0 h-full w-full drop-shadow-[0_18px_40px_rgba(230,0,18,0.14)]" />

          <div className="relative z-10 grid w-full grid-cols-12 items-center gap-3 sm:gap-5 md:gap-7">
            {/* Left Flanking Photo */}
            <motion.button
              type="button"
              key={`left-${leftPhoto.id}`}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35 }}
              onClick={() => setCenterIndex(leftIndex)}
              aria-label={`Focus ${leftPhoto.caption}`}
              className="group relative col-span-3 hidden overflow-hidden bg-black focus-visible:outline-2 focus-visible:outline-white sm:block"
            >
              <img
                src={leftPhoto.src}
                alt={leftPhoto.alt}
                referrerPolicy="no-referrer"
                className="aspect-[280/440] w-full object-cover transition-transform duration-400 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-black/10 transition-opacity group-hover:opacity-0" />
            </motion.button>

            {/* Center Featured Photo */}
            <motion.div
              key={`center-${centerPhoto.id}`}
              initial={{ opacity: 0.7, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              className="col-span-12 sm:col-span-6"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(centerIndex)}
                aria-label={`Zoom ${centerPhoto.caption}`}
                className="group relative block w-full overflow-hidden bg-black focus-visible:outline-2 focus-visible:outline-white"
              >
                <img
                  src={centerPhoto.src}
                  alt={centerPhoto.alt}
                  referrerPolicy="no-referrer"
                  className="aspect-[564/616] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute right-3 bottom-3 flex h-9 w-9 items-center justify-center bg-black/75 text-white opacity-0 backdrop-blur-xs transition-opacity duration-200 group-hover:opacity-100">
                  <Maximize2 className="h-4 w-4" />
                </span>
              </button>
            </motion.div>

            {/* Right Flanking Photo */}
            <motion.button
              type="button"
              key={`right-${rightPhoto.id}`}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35 }}
              onClick={() => setCenterIndex(rightIndex)}
              aria-label={`Focus ${rightPhoto.caption}`}
              className="group relative col-span-3 hidden overflow-hidden bg-black focus-visible:outline-2 focus-visible:outline-white sm:block"
            >
              <img
                src={rightPhoto.src}
                alt={rightPhoto.alt}
                referrerPolicy="no-referrer"
                className="aspect-[280/440] w-full object-cover transition-transform duration-400 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-black/10 transition-opacity group-hover:opacity-0" />
            </motion.button>
          </div>
        </div>

        {/* Right Navigation Arrow */}
        <button
          type="button"
          onClick={handleNext}
          aria-label="Next visual photo"
          className="z-20 flex h-10 w-10 shrink-0 items-center justify-center text-[#111111] transition-transform duration-150 hover:translate-x-1 hover:text-[#E60012] focus-visible:outline-2 focus-visible:outline-[#E60012]"
        >
          <ChevronRight className="h-6 w-6" strokeWidth={2} />
        </button>
      </div>

      {/* 3 Pagination Dots matching PC */}
      <div className="mt-5 flex items-center justify-center gap-3">
        {GALLERY_PHOTOS.map((photo, idx) => {
          const isActive = idx === centerIndex;
          return (
            <button
              key={photo.id}
              type="button"
              aria-label={`Show slide ${idx + 1}`}
              onClick={() => setCenterIndex(idx)}
              className={`h-2.5 w-2.5 rounded-full transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#E60012] ${
                isActive
                  ? 'scale-110 bg-[#E60012]'
                  : 'bg-[#D0D0D0] hover:bg-[#999999]'
              }`}
            />
          );
        })}
      </div>

      {/* Fullscreen Editorial Lightbox Modal */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {lightboxIndex !== null && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setLightboxIndex(null)}
                className="fixed inset-0 z-[100] flex items-center justify-center overscroll-contain bg-black/92 p-4 backdrop-blur-sm sm:p-8"
              >
                <motion.div
                  initial={{ scale: 0.94, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.94, opacity: 0 }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative flex max-h-[90vh] w-full max-w-4xl flex-col items-center"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(null)}
                    aria-label="Close lightbox"
                    className="absolute -top-11 right-0 flex h-10 w-10 items-center justify-center text-white/80 transition-colors hover:text-[#E60012]"
                  >
                    <X className="h-6 w-6" />
                  </button>

                  <div className="relative flex w-full items-center justify-center gap-4">
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex((lightboxIndex - 1 + total) % total)
                      }
                      aria-label="Previous image"
                      className="flex h-11 w-11 shrink-0 items-center justify-center bg-white/10 text-white transition-colors hover:bg-[#E60012]"
                    >
                      <ChevronLeft className="h-6 w-6" />
                    </button>

                    <div className="overflow-hidden border-4 border-[#E60012] bg-black">
                      <img
                        src={GALLERY_PHOTOS[lightboxIndex].src}
                        alt={GALLERY_PHOTOS[lightboxIndex].alt}
                        referrerPolicy="no-referrer"
                        className="max-h-[72vh] w-auto object-contain"
                      />
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex((lightboxIndex + 1) % total)
                      }
                      aria-label="Next image"
                      className="flex h-11 w-11 shrink-0 items-center justify-center bg-white/10 text-white transition-colors hover:bg-[#E60012]"
                    >
                      <ChevronRight className="h-6 w-6" />
                    </button>
                  </div>

                  <div className="mt-4 flex w-full max-w-xl items-center justify-between text-xs text-white/75">
                    <span>{GALLERY_PHOTOS[lightboxIndex].caption}</span>
                    <span className="font-mono-num text-white/50">
                      0{lightboxIndex + 1} / 0{total} ·{' '}
                      {GALLERY_PHOTOS[lightboxIndex].location}
                    </span>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
