import { useState } from 'react';
import { motion } from 'motion/react';
import { ShoppingCart, Store, ArrowRight, Check } from 'lucide-react';
import { STREAMING_PLATFORMS } from '../data/albumData';
import { ScrollHalftoneCluster } from './ScrollHalftoneCluster';

interface StreamingPurchaseSectionProps {
  onOpenStore: (tab: 'online' | 'offline') => void;
}

function StreamingGlyph({ id }: { id: string }) {
  switch (id) {
    case 'apple':
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7 fill-[#111111]" aria-hidden="true">
          <path d="M18.5 3.5v11.6a3.4 3.4 0 1 1-1.6-2.88V7.1L9.5 8.75v8.35a3.4 3.4 0 1 1-1.6-2.88V6.1l10.6-2.6Z" />
        </svg>
      );
    case 'spotify':
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7 fill-[#111111]" aria-hidden="true">
          <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm4.58 14.42a.62.62 0 0 1-.86.2c-2.36-1.44-5.34-1.76-8.84-.96a.62.62 0 1 1-.28-1.22c3.83-.87 7.12-.5 9.77 1.12a.62.62 0 0 1 .21.86Zm1.22-2.72a.78.78 0 0 1-1.07.26c-2.7-1.66-6.82-2.14-10.01-1.17a.78.78 0 1 1-.46-1.49c3.65-1.11 8.18-.57 11.28 1.33.37.23.48.71.26 1.07Zm.1-2.83C14.66 8.95 9.32 8.77 6.23 9.7a.94.94 0 1 1-.55-1.79c3.55-1.08 9.45-.87 13.18 1.35a.94.94 0 0 1-.96 1.61Z" />
        </svg>
      );
    case 'melon':
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7 fill-[#111111]" aria-hidden="true">
          <path d="M11.2 6.8a5.8 5.8 0 1 0 0 11.6 5.8 5.8 0 0 0 0-11.6Zm0 8.5a2.7 2.7 0 1 1 0-5.4 2.7 2.7 0 0 1 0 5.4Z" />
          <circle cx="17.8" cy="7.2" r="1.9" />
        </svg>
      );
    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7 fill-[#111111]" aria-hidden="true">
          <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 17a7 7 0 1 1 0-14 7 7 0 0 1 0 14Zm-1.8-9.8 5.2 2.8-5.2 2.8V9.2Z" />
        </svg>
      );
    case 'bugs':
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#111111" />
          <path
            d="M9 7.2h4.2c1.7 0 2.8.9 2.8 2.2 0 .9-.5 1.6-1.3 1.9 1 .3 1.7 1.1 1.7 2.2 0 1.5-1.2 2.5-3 2.5H9V7.2Zm2.1 3.6h1.9c.7 0 1.1-.4 1.1-.9s-.4-.9-1.1-.9h-1.9v1.8Zm0 3.4h2.1c.8 0 1.2-.4 1.2-1s-.4-1-1.2-1h-2.1v2Z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case 'genie':
    default:
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7 fill-[#111111]" aria-hidden="true">
          <path d="M13.8 5.2c-2.5 0-4.2 1.7-4.2 4.1 0 2.2 1.5 3.8 3.7 3.8 1 0 1.8-.3 2.4-.9v1.5c0 1.7-.9 2.7-2.6 2.7-1.1 0-2-.4-2.7-1.1l-1.3 1.6c1 1 2.4 1.5 4.1 1.5 3 0 4.8-1.8 4.8-5V5.5h-2.2v.9c-.6-.8-1.4-1.2-2.6-1.2Zm.5 6c-1.3 0-2.2-.9-2.2-2.1 0-1.3.9-2.2 2.2-2.2 1.2 0 2.1.9 2.1 2.2 0 1.2-.9 2.1-2.1 2.1Z" />
        </svg>
      );
  }
}

export function StreamingPurchaseSection({
  onOpenStore,
}: StreamingPurchaseSectionProps) {
  const [selectedPlatform, setSelectedPlatform] = useState<string | null>(null);
  const [purchaseChannel, setPurchaseChannel] = useState<'online' | 'offline'>(
    'online'
  );

  const handlePlatformClick = (id: string, name: string) => {
    setSelectedPlatform(name);
    window.setTimeout(() => {
      setSelectedPlatform((prev) => (prev === name ? null : prev));
    }, 3200);
  };

  return (
    <section
      id="store"
      className="relative z-10 mx-auto max-w-[1200px] px-6 py-20 md:px-10 md:py-28"
    >
      {/* Scroll-reactive gray halftone cluster at bottom-right matching PC */}
      <ScrollHalftoneCluster
        direction="right"
        density="dense"
        className="absolute -right-24 -bottom-14 h-80 w-80 md:h-[420px] md:w-[420px]"
      />

      {/* Section Title matching PC left-aligned heading inside container */}
      <motion.h2
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.55 }}
        className="font-display-wide text-2xl font-bold tracking-tight text-[#111111] sm:text-3xl md:text-[32px]"
      >
        STREAMING &amp; PURCHASE
      </motion.h2>

      {/* Streaming Sub-block */}
      <div className="mt-10">
        <h3 className="font-display-wide text-sm font-bold tracking-tight text-[#181818] sm:text-base">
          STREAMING
        </h3>

        <div className="mx-auto mt-8 grid max-w-[920px] grid-cols-3 gap-y-8 gap-x-4 sm:grid-cols-6 sm:gap-x-6">
          {STREAMING_PLATFORMS.map((platform, idx) => (
            <motion.a
              key={platform.id}
              href={platform.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05, duration: 0.4 }}
              onClick={() => handlePlatformClick(platform.id, platform.name)}
              className="group flex flex-col items-center gap-2.5 text-center focus-visible:outline-2 focus-visible:outline-[#E60012]"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#ECECEC]/85 shadow-2xs transition-all duration-200 group-hover:-translate-y-1.5 group-hover:bg-white group-hover:shadow-md">
                <StreamingGlyph id={platform.id} />
              </div>
              <span className="text-[12px] font-medium text-[#333333] transition-colors group-hover:text-[#E60012]">
                {platform.name}
              </span>
            </motion.a>
          ))}
        </div>

        {selectedPlatform && (
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-5 flex items-center justify-center gap-1.5 text-xs font-medium text-[#E60012]"
          >
            <Check className="h-3.5 w-3.5" />
            <span>
              {selectedPlatform}에서 CORTIS &apos;GREENGREEN&apos; 스트리밍 페이지를 엽니다.
            </span>
          </motion.p>
        )}
      </div>

      {/* Hairline Horizontal Divider matching PC */}
      <div className="mx-auto my-12 h-px max-w-[920px] bg-black/15" />

      {/* Album Purchase Sub-block */}
      <div className="text-center">
        <h3 className="font-display-wide text-sm font-bold tracking-tight text-[#181818] sm:text-base">
          ALBUM PURCHASE
        </h3>

        <div className="mx-auto mt-8 flex max-w-[660px] flex-col items-center justify-center gap-6 sm:flex-row sm:gap-12">
          <button
            type="button"
            onClick={() => {
              setPurchaseChannel('online');
              onOpenStore('online');
            }}
            className={`group flex items-center gap-3 px-4 py-2 transition-colors focus-visible:outline-2 focus-visible:outline-[#E60012] ${
              purchaseChannel === 'online'
                ? 'text-[#111111]'
                : 'text-[#555555] hover:text-[#111111]'
            }`}
          >
            <ShoppingCart className="h-5 w-5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:text-[#E60012]" />
            <span className="font-display-wide text-[13px] font-bold tracking-tight">
              ONLINE SHOP
            </span>
          </button>

          <span
            aria-hidden="true"
            className="hidden h-7 w-px bg-black/18 sm:block"
          />

          <button
            type="button"
            onClick={() => {
              setPurchaseChannel('offline');
              onOpenStore('offline');
            }}
            className={`group flex items-center gap-3 px-4 py-2 transition-colors focus-visible:outline-2 focus-visible:outline-[#E60012] ${
              purchaseChannel === 'offline'
                ? 'text-[#111111]'
                : 'text-[#555555] hover:text-[#111111]'
            }`}
          >
            <Store className="h-5 w-5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:text-[#E60012]" />
            <span className="font-display-wide text-[13px] font-bold tracking-tight">
              OFFLINE STORE
            </span>
          </button>
        </div>

        <div className="mt-10 flex justify-center">
          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onOpenStore(purchaseChannel)}
            className="group inline-flex h-12 min-w-[200px] items-center justify-center gap-4 rounded-md bg-[#0B0B0B] px-7 text-xs font-bold tracking-[0.08em] text-white shadow-md transition-colors duration-200 hover:bg-[#E60012] focus-visible:outline-2 focus-visible:outline-[#E60012]"
          >
            <span>BUY NOW</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </motion.button>
        </div>
      </div>
    </section>
  );
}
