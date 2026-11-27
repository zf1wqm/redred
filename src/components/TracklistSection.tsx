import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Play, Pause, Volume2, Square } from 'lucide-react';
import { TRACKLIST, type TrackItem } from '../data/albumData';
import { ScrollHalftoneCluster } from './ScrollHalftoneCluster';

interface TracklistSectionProps {
  activeTrack: TrackItem | null;
  isPlaying: boolean;
  beatStep: number;
  onSelectTrack: (track: TrackItem) => void;
  onStopAudio: () => void;
}

export function TracklistSection({
  activeTrack,
  isPlaying,
  beatStep,
  onSelectTrack,
  onStopAudio,
}: TracklistSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Dynamic scroll-driven CD rotation
  const scrollRotation = useTransform(scrollYProgress, [0, 1], [-45, 165]);

  return (
    <section
      id="tracklist"
      ref={sectionRef}
      className="relative z-10 mx-auto max-w-[1200px] px-6 py-16 md:px-10 md:py-28"
    >
      {/* Scroll-reactive gray halftone cluster on right matching PC */}
      <ScrollHalftoneCluster
        direction="right"
        density="dense"
        className="absolute -right-24 -bottom-24 h-80 w-80 md:h-[420px] md:w-[420px]"
      />

      <div className="relative grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
        {/* Left: Halftone CD Disc */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center justify-center lg:col-span-6"
        >
          <div className="relative flex items-center justify-center">
            {/* Beat-reactive halo ring when playing */}
            {isPlaying && (
              <motion.div
                animate={{
                  scale: beatStep % 4 === 0 ? 1.07 : 1.01,
                  opacity: beatStep % 4 === 0 ? 0.45 : 0.18,
                }}
                transition={{ duration: 0.12 }}
                className="pointer-events-none absolute inset-0 rounded-full border-2 border-[#E60012]"
              />
            )}

            <button
              type="button"
              onClick={() => {
                if (activeTrack && isPlaying) {
                  onStopAudio();
                } else {
                  onSelectTrack(activeTrack ?? TRACKLIST[1]);
                }
              }}
              aria-label={
                isPlaying
                  ? `Pause ${activeTrack?.title ?? 'track'}`
                  : 'Play tracklist preview'
              }
              className="group relative flex h-72 w-72 cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-[#E60012] sm:h-96 sm:w-96 md:h-[440px] md:w-[440px]"
            >
              <motion.div
                style={{ rotate: isPlaying ? undefined : scrollRotation }}
                className="h-full w-full rounded-full"
              >
                <img
                  src="/assets/cortis/cd-disc.png"
                  alt="CORTIS GREENGREEN Halftone CD Disc"
                  referrerPolicy="no-referrer"
                  className={`block h-full w-full rounded-full object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.12)] transition-transform duration-300 group-hover:scale-[1.02] ${
                    isPlaying ? 'animate-cd-spin' : ''
                  }`}
                />
              </motion.div>

              {/* Center Play/Pause Affordance dead-center inside CD spindle hole */}
              <span className="pointer-events-none absolute top-1/2 left-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-[#111111] shadow-md transition-all duration-200 group-hover:scale-110 group-hover:bg-[#E60012] group-hover:text-white sm:h-14 sm:w-14">
                {isPlaying ? (
                  <Pause className="h-5 w-5 fill-current" />
                ) : (
                  <Play className="ml-0.5 h-5 w-5 fill-current" />
                )}
              </span>
            </button>
          </div>
        </motion.div>

        {/* Right: Tracklist Column */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 lg:pl-8"
        >
          <h2 className="font-display-wide text-2xl font-bold tracking-tight text-[#111111] sm:text-3xl md:text-[32px]">
            TRACKLIST
          </h2>

          <ul className="mt-8 space-y-2.5 sm:space-y-3">
            {TRACKLIST.map((track, idx) => {
              const isSelected = activeTrack?.number === track.number;
              const isRowPlaying = isSelected && isPlaying;

              return (
                <motion.li
                  key={track.number}
                  initial={{ opacity: 0, x: 18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.06, duration: 0.4 }}
                >
                  <button
                    type="button"
                    onClick={() => onSelectTrack(track)}
                    className={`group flex w-full items-center justify-between gap-4 border-b border-transparent px-2.5 py-2 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-[#E60012] ${
                      isSelected
                        ? 'border-black/15 bg-white/75'
                        : 'hover:translate-x-1.5 hover:bg-white/45'
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-4">
                      <span
                        className={`font-mono-num text-[15px] font-medium transition-colors sm:text-[17px] ${
                          isRowPlaying
                            ? 'text-[#E60012]'
                            : 'text-[#333333] group-hover:text-[#E60012]'
                        }`}
                      >
                        {track.number}
                      </span>

                      <span
                        className={`truncate text-[16px] tracking-tight transition-colors sm:text-[18px] ${
                          isRowPlaying
                            ? 'font-bold text-[#E60012]'
                            : 'font-medium text-[#181818] group-hover:text-[#111111]'
                        }`}
                      >
                        {track.title}
                      </span>

                      {track.isTitle && (
                        <span className="shrink-0 bg-[#E60012] px-2.5 py-[2px] text-[10px] font-bold tracking-[0.08em] text-white">
                          TITLE
                        </span>
                      )}
                    </div>

                    <div className="flex shrink-0 items-center gap-3">
                      {isRowPlaying ? (
                        <span className="flex items-end gap-0.5 h-3.5" aria-hidden="true">
                          {[0, 1, 2].map((bar) => (
                            <span
                              key={bar}
                              style={{
                                height: `${
                                  35 + (((beatStep + bar * 3) % 4) * 20)
                                }%`,
                              }}
                              className="w-[3px] bg-[#E60012] transition-all duration-75"
                            />
                          ))}
                        </span>
                      ) : (
                        <Play className="h-3.5 w-3.5 text-black/30 opacity-0 transition-opacity group-hover:opacity-100" />
                      )}
                      <span className="font-mono-num text-xs text-black/45">
                        {track.duration}
                      </span>
                    </div>
                  </button>
                </motion.li>
              );
            })}
          </ul>

          {/* Active Track Synth Preview Readout */}
          <div className="mt-7 border-t border-black/12 pt-4">
            {activeTrack ? (
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#111111]">
                    <Volume2
                      className={`h-4 w-4 shrink-0 ${
                        isPlaying ? 'text-[#E60012]' : 'text-black/45'
                      }`}
                    />
                    <span className="truncate">
                      {activeTrack.number}. {activeTrack.title}
                    </span>
                    <span className="font-mono-num text-[11px] text-black/45">
                      · {activeTrack.bpm} BPM
                    </span>
                  </div>
                  <p className="mt-0.5 truncate text-xs text-black/55">
                    {activeTrack.mood} · {activeTrack.credits}
                  </p>
                </div>

                {isPlaying ? (
                  <button
                    type="button"
                    onClick={onStopAudio}
                    className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2.5 bg-[#111111] px-6 py-3 text-xs font-bold tracking-[0.1em] text-white shadow-sm transition-all duration-150 hover:scale-[1.02] hover:bg-[#E60012] focus-visible:outline-2 focus-visible:outline-[#E60012] sm:text-[13px]"
                  >
                    <Square className="h-3.5 w-3.5 fill-current" />
                    STOP
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => onSelectTrack(activeTrack)}
                    className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2.5 bg-[#E60012] px-6 py-3 text-xs font-bold tracking-[0.1em] text-white shadow-sm transition-all duration-150 hover:scale-[1.02] hover:bg-[#111111] focus-visible:outline-2 focus-visible:outline-[#E60012] sm:text-[13px]"
                  >
                    <Play className="h-4 w-4 fill-current" />
                    PREVIEW
                  </button>
                )}
              </div>
            ) : (
              <p className="text-xs text-black/50">
                트랙을 클릭하면 하프톤 CD가 회전하며 신스 비트 프리뷰가 재생됩니다.
              </p>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
