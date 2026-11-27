import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Menu, X, Volume2, VolumeX } from 'lucide-react';
import { NAV_LINKS } from '../data/albumData';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  isPlayingAudio: boolean;
  activeTrackTitle: string | null;
  onStopAudio: () => void;
}

export function Header({
  cartCount,
  onOpenCart,
  isPlayingAudio,
  activeTrackTitle,
  onStopAudio,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useBodyScrollLock(menuOpen);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-colors duration-200 ${
          scrolled
            ? 'bg-[#F7F7F7]/90 backdrop-blur-md border-b border-black/8'
            : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-[1840px] items-center justify-between gap-6 px-5 py-4 md:px-10 md:py-5">
          {/* Zone 1: Brand Graphic Mark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            aria-label="CORTIS Home"
            className="group relative flex shrink-0 items-center focus-visible:outline-2 focus-visible:outline-[#E60012]"
          >
            <img
              src="/assets/cortis/logo-mark.png"
              alt="CORTIS Emblem"
              referrerPolicy="no-referrer"
              className="h-8 w-8 object-contain transition-transform duration-200 group-hover:scale-110 group-hover:rotate-[-6deg] md:h-9 md:w-9"
            />
          </a>

          {/* Zone 2 & 3: Nav links + Shopping Bag + Hamburger (matching PC mockup layout) */}
          <div className="flex items-center gap-6 md:gap-10">
            <nav
              aria-label="Primary Navigation"
              className="hidden items-center gap-7 lg:flex xl:gap-9"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.id);
                  }}
                  className="group relative shrink-0 whitespace-nowrap text-[13px] font-semibold tracking-[0.08em] text-[#141414] transition-colors hover:text-[#E60012] focus-visible:outline-2 focus-visible:outline-[#E60012]"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 h-[1.5px] w-0 bg-[#E60012] transition-all duration-200 group-hover:w-full" />
                </a>
              ))}
            </nav>

            <div className="flex shrink-0 items-center gap-4 md:gap-5">
              {isPlayingAudio && activeTrackTitle && (
                <button
                  type="button"
                  onClick={onStopAudio}
                  title="Stop track preview"
                  className="hidden items-center gap-1.5 border border-black/15 bg-white/80 px-2.5 py-1 text-[11px] font-semibold tracking-wider text-[#111111] transition-colors hover:border-[#E60012] hover:text-[#E60012] sm:inline-flex"
                >
                  <Volume2 className="h-3.5 w-3.5 text-[#E60012]" />
                  <span className="max-w-[110px] truncate">{activeTrackTitle}</span>
                </button>
              )}

              <button
                type="button"
                onClick={onOpenCart}
                aria-label="Open album cart and store"
                className="relative flex h-10 w-10 items-center justify-center text-[#141414] transition-transform duration-150 hover:scale-105 hover:text-[#E60012] focus-visible:outline-2 focus-visible:outline-[#E60012]"
              >
                <ShoppingBag className="h-[19px] w-[19px]" strokeWidth={1.75} />
                {cartCount > 0 && (
                  <span className="font-mono-num absolute top-1 right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#E60012] px-1 text-[10px] font-bold text-white">
                    {cartCount}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-label="Open menu"
                className="flex h-10 w-10 items-center justify-center text-[#141414] transition-transform duration-150 hover:scale-105 hover:text-[#E60012] focus-visible:outline-2 focus-visible:outline-[#E60012]"
              >
                <Menu className="h-5 w-5" strokeWidth={1.75} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Fullscreen Editorial Index Menu Drawer */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {menuOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="fixed inset-0 z-[100] flex justify-end overscroll-contain bg-black/60 backdrop-blur-xs"
                onClick={() => setMenuOpen(false)}
              >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-full max-w-md flex-col justify-between bg-[#111111] p-8 text-white shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between border-b border-white/10 pb-6">
                  <div className="flex items-center gap-3">
                    <img
                      src="/assets/cortis/footer-emblem.png"
                      alt="CORTIS"
                      className="h-8 w-8 object-contain"
                    />
                    <span className="font-display-wide text-sm tracking-wider text-white">
                      CORTIS
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    aria-label="Close menu"
                    className="flex h-10 w-10 items-center justify-center text-white/80 transition-colors hover:text-[#E60012]"
                  >
                    <X className="h-6 w-6" />
                  </button>
                </div>

                <nav className="mt-10 flex flex-col gap-5">
                  {NAV_LINKS.map((link, idx) => (
                    <motion.button
                      key={link.id}
                      type="button"
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 * idx }}
                      onClick={() => scrollToSection(link.id)}
                      className="group flex items-baseline justify-between border-b border-white/10 pb-3 text-left transition-colors hover:border-[#E60012]"
                    >
                      <span className="font-display-wide text-2xl tracking-tight text-white transition-transform duration-200 group-hover:translate-x-2 group-hover:text-[#E60012]">
                        {link.label}
                      </span>
                      <span className="font-mono-num text-xs text-white/40 group-hover:text-[#E60012]">
                        0{idx + 1}
                      </span>
                    </motion.button>
                  ))}
                </nav>
              </div>

              <div className="space-y-4 border-t border-white/10 pt-6">
                <div className="flex items-center justify-between text-xs text-white/60">
                  <span>2ND EP ALBUM &apos;GREENGREEN&apos;</span>
                  <span>LEAD SINGLE &apos;REDRED&apos;</span>
                </div>
                <div className="flex gap-3">
                  {isPlayingAudio && (
                    <button
                      type="button"
                      onClick={onStopAudio}
                      className="flex flex-1 items-center justify-center gap-2 border border-white/20 px-4 py-3 text-xs font-semibold tracking-wider text-white transition-colors hover:border-[#E60012] hover:text-[#E60012]"
                    >
                      <VolumeX className="h-4 w-4" />
                      STOP AUDIO
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      onOpenCart();
                    }}
                    className="flex flex-1 items-center justify-center gap-2 bg-[#E60012] px-4 py-3 text-xs font-bold tracking-wider text-white transition-colors hover:bg-[#c80010]"
                  >
                    <ShoppingBag className="h-4 w-4" />
                    STORE ({cartCount})
                  </button>
                </div>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>,
      document.body
    )}
    </>
  );
}
