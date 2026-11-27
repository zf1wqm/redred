import { useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { Play } from 'lucide-react';
import { ABOUT_COPY } from '../data/albumData';
import { TornRedAboutBacking } from './TornEdges';
import { ScrollHalftoneCluster } from './ScrollHalftoneCluster';

interface AboutSectionProps {
  onPlayTrackNumber: (trackNumber: string) => void;
}

export function AboutSection({ onPlayTrackNumber }: AboutSectionProps) {
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  // Interactive 3D tilt on the torn-paper photo frame
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), {
    stiffness: 180,
    damping: 22,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const activeTagObj = ABOUT_COPY.tags.find((t) => t.label === selectedTag);

  return (
    <section
      id="about"
      className="relative z-10 mx-auto max-w-[1200px] px-6 py-16 md:px-10 md:py-28"
    >
      {/* Scroll-reactive gray halftone cluster on lower-left matching PC */}
      <ScrollHalftoneCluster
        direction="left"
        className="absolute -bottom-16 -left-24 h-72 w-72 md:h-96 md:w-96"
      />

      <div className="relative grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Copy Column */}
        <motion.div
          initial={{ opacity: 0, x: -32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6"
        >
          <h2 className="font-display-wide text-2xl font-bold tracking-tight text-[#111111] sm:text-3xl md:text-[32px]">
            {ABOUT_COPY.heading}
          </h2>

          <div className="mt-6 space-y-1.5 text-[14px] leading-[1.75] text-[#2B2B2B] sm:text-[15px]">
            {ABOUT_COPY.lines.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>

          {/* 4 Interactive Tag Buttons matching PC pill layout */}
          <div className="mt-10 flex flex-wrap items-center gap-3 sm:mt-14">
            {ABOUT_COPY.tags.map((tag) => {
              const isSelected = selectedTag === tag.label;
              return (
                <button
                  key={tag.label}
                  type="button"
                  onClick={() =>
                    setSelectedTag(isSelected ? null : tag.label)
                  }
                  className={`min-w-[82px] rounded-full px-5 py-1.5 text-center text-[12px] font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#E60012] ${
                    isSelected
                      ? 'bg-[#E60012] text-white shadow-sm'
                      : 'bg-[#E5E5E5]/90 text-[#525252] hover:bg-[#111111] hover:text-white'
                  }`}
                >
                  {tag.label}
                </button>
              );
            })}
          </div>

          {/* Interactive Keyword Story Reveal */}
          {activeTagObj && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 flex flex-wrap items-center justify-between gap-3 border border-black/10 bg-white/85 px-4 py-3 backdrop-blur-xs"
            >
              <p className="text-xs font-medium text-[#222222]">
                <span className="mr-2 font-bold text-[#E60012]">
                  #{activeTagObj.label}
                </span>
                {activeTagObj.note}
              </p>
              <button
                type="button"
                onClick={() => onPlayTrackNumber(activeTagObj.targetTrack)}
                className="inline-flex shrink-0 items-center gap-1.5 bg-[#111111] px-3 py-1.5 text-[11px] font-semibold tracking-wider text-white transition-colors hover:bg-[#E60012]"
              >
                <Play className="h-3 w-3 fill-current" />
                TRACK {activeTagObj.targetTrack}
              </button>
            </motion.div>
          )}
        </motion.div>

        {/* Right Torn Red Photo Column */}
        <motion.div
          initial={{ opacity: 0, x: 36, rotate: 1.5 }}
          whileInView={{ opacity: 1, x: 0, rotate: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex justify-center lg:col-span-6 lg:justify-end"
        >
          <motion.div
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ rotateX, rotateY, transformPerspective: 1000 }}
            className="relative w-full max-w-[540px] p-5 sm:p-7"
          >
            {/* Red torn paper cutout backdrop */}
            <TornRedAboutBacking className="absolute inset-0 h-full w-full drop-shadow-[0_18px_36px_rgba(230,0,18,0.16)]" />

            {/* High-contrast B&W cropped photograph */}
            <div className="relative z-10 overflow-hidden bg-black">
              <img
                src="/assets/cortis/about-photo.png"
                alt="CORTIS 2nd EP GREENGREEN Bridge Editorial Photo"
                referrerPolicy="no-referrer"
                className="block h-auto w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
