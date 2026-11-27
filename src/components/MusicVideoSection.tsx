import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Play, X, ExternalLink } from 'lucide-react';
import { MUSIC_VIDEOS, type MusicVideoItem } from '../data/albumData';
import { TornPaperEdgeTop, TornPaperEdgeBottom } from './TornEdges';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';

interface MusicVideoSectionProps {
  onStopAudio: () => void;
}

export function MusicVideoSection({ onStopAudio }: MusicVideoSectionProps) {
  const [activeVideo, setActiveVideo] = useState<MusicVideoItem | null>(null);

  useBodyScrollLock(activeVideo !== null);

  const mainMv = MUSIC_VIDEOS[0];
  const sideMvs = MUSIC_VIDEOS.slice(1);

  const openVideoModal = (mv: MusicVideoItem) => {
    // Stop Web Audio synth preview so YouTube audio plays cleanly
    onStopAudio();
    setActiveVideo(mv);
  };

  const closeVideoModal = () => {
    setActiveVideo(null);
  };

  useEffect(() => {
    if (!activeVideo) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeVideoModal();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeVideo]);

  return (
    <section id="video" className="relative z-10 w-full py-6">
      {/* Top Jagged White-to-Charcoal Torn Paper Edge */}
      <TornPaperEdgeTop />

      {/* Full-bleed Dark Charcoal Band */}
      <div className="bg-[#1E1E1E] px-6 py-10 text-white sm:px-10 md:py-16">
        <div className="mx-auto max-w-[1160px]">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
            className="font-display-wide text-2xl font-bold tracking-tight text-white sm:text-3xl md:text-[32px]"
          >
            MUSIC VIDEO
          </motion.h2>

          {/* Asymmetric 2-Column Layout matching PC */}
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
            {/* Large Main MV Card (Left ~7 cols) */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7"
            >
              <button
                type="button"
                onClick={() => openVideoModal(mainMv)}
                className="group relative block w-full overflow-hidden bg-black text-left focus-visible:outline-2 focus-visible:outline-[#E60012]"
              >
                <img
                  src={mainMv.thumbnail}
                  alt={`${mainMv.title} ${mainMv.subtitle}`}
                  referrerPolicy="no-referrer"
                  className="aspect-[743/426] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-black/15 transition-colors duration-300 group-hover:bg-black/40" />
                <span className="absolute top-1/2 left-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white opacity-0 backdrop-blur-sm transition-all duration-200 group-hover:scale-110 group-hover:bg-[#E60012] group-hover:opacity-100">
                  <Play className="ml-1 h-7 w-7 fill-current" />
                </span>
              </button>

              <div className="mt-3.5 flex items-start justify-between gap-4">
                <button
                  type="button"
                  onClick={() => openVideoModal(mainMv)}
                  className="text-left transition-colors hover:text-[#E60012]"
                >
                  <h3 className="text-[18px] font-bold tracking-tight text-white">
                    {mainMv.title}
                  </h3>
                  <p className="text-[12px] text-white/60">{mainMv.subtitle}</p>
                </button>
                <a
                  href={mainMv.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Watch ${mainMv.title} on YouTube`}
                  className="inline-flex items-center gap-1 pt-1 text-[11px] font-medium text-white/55 transition-colors hover:text-[#FF2B2B]"
                >
                  <span>YouTube</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </motion.div>

            {/* Stacked Side MV Cards (Right ~5 cols) */}
            <div className="flex flex-col gap-6 lg:col-span-5">
              {sideMvs.map((mv, idx) => (
                <motion.div
                  key={mv.id}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ delay: 0.08 * (idx + 1), duration: 0.5 }}
                  className="group grid grid-cols-12 items-start gap-5"
                >
                  <button
                    type="button"
                    onClick={() => openVideoModal(mv)}
                    className="relative col-span-7 overflow-hidden bg-black text-left focus-visible:outline-2 focus-visible:outline-[#E60012]"
                  >
                    <img
                      src={mv.thumbnail}
                      alt={`${mv.title} ${mv.subtitle}`}
                      referrerPolicy="no-referrer"
                      className="aspect-[318/200] w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                    />
                    <div className="absolute inset-0 bg-black/10 transition-colors duration-200 group-hover:bg-black/40" />
                    <span className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/20 text-white opacity-0 backdrop-blur-xs transition-all duration-200 group-hover:bg-[#E60012] group-hover:opacity-100">
                      <Play className="ml-0.5 h-5 w-5 fill-current" />
                    </span>
                  </button>

                  <div className="col-span-5 pt-0.5">
                    <button
                      type="button"
                      onClick={() => openVideoModal(mv)}
                      className="text-left focus-visible:outline-2 focus-visible:outline-[#E60012]"
                    >
                      <h3 className="text-[17px] font-bold tracking-tight text-white transition-colors group-hover:text-[#FF2B2B]">
                        {mv.title}
                      </h3>
                      <p className="mt-0.5 text-[12px] text-white/60">
                        {mv.subtitle}
                      </p>
                    </button>
                    <a
                      href={mv.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Watch ${mv.title} on YouTube`}
                      className="mt-2 inline-flex items-center gap-1 text-[11px] font-medium text-white/45 transition-colors hover:text-[#FF2B2B]"
                    >
                      <span>YouTube</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Jagged Charcoal-to-White Torn Paper Edge */}
      <TornPaperEdgeBottom />

      {/* Embedded YouTube Music Video Player Modal */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {activeVideo && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={closeVideoModal}
                className="fixed inset-0 z-[100] flex items-center justify-center overscroll-contain bg-black/90 p-4 backdrop-blur-md"
              >
                <motion.div
                  initial={{ scale: 0.94, y: 16, opacity: 0 }}
                  animate={{ scale: 1, y: 0, opacity: 1 }}
                  exit={{ scale: 0.94, y: 16, opacity: 0 }}
                  onClick={(e) => e.stopPropagation()}
                  className="w-full max-w-4xl border border-white/15 bg-[#121212] text-white shadow-2xl"
                >
                  {/* Modal Top Bar */}
                  <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
                    <div>
                      <span className="text-[11px] font-bold tracking-[0.14em] text-[#FF2B2B]">
                        {activeVideo.director}
                      </span>
                      <h3 className="font-display-wide mt-0.5 text-lg text-white">
                        {activeVideo.title} — {activeVideo.subtitle}
                      </h3>
                    </div>
                    <div className="flex items-center gap-3">
                      <a
                        href={activeVideo.youtubeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 border border-white/20 px-3 py-1.5 text-xs font-semibold text-white/85 transition-colors hover:border-[#E60012] hover:bg-[#E60012] hover:text-white"
                      >
                        <span>YouTube</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                      <button
                        type="button"
                        onClick={closeVideoModal}
                        aria-label="Close video player"
                        className="flex h-10 w-10 items-center justify-center text-white/75 transition-colors hover:text-[#E60012]"
                      >
                        <X className="h-5 w-5" />
                      </button>
                    </div>
                  </div>

                  {/* Embedded Real YouTube Player */}
                  <div className="relative aspect-video w-full bg-black">
                    <iframe
                      key={activeVideo.youtubeId}
                      src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?autoplay=1&rel=0`}
                      title={`${activeVideo.title} ${activeVideo.subtitle}`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      className="h-full w-full border-0"
                    />
                  </div>

                  {/* Description & MV Switcher */}
                  <div className="space-y-4 px-6 py-4">
                    <p className="text-xs leading-relaxed text-white/75">
                      {activeVideo.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-2">
                      {MUSIC_VIDEOS.map((mv) => {
                        const selected = mv.id === activeVideo.id;
                        return (
                          <button
                            key={mv.id}
                            type="button"
                            onClick={() => openVideoModal(mv)}
                            className={`px-3.5 py-2 text-xs font-semibold tracking-wide transition-colors ${
                              selected
                                ? 'bg-[#E60012] text-white'
                                : 'bg-white/8 text-white/75 hover:bg-white/15 hover:text-white'
                            }`}
                          >
                            {mv.title} · {mv.subtitle}
                          </button>
                        );
                      })}
                    </div>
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
