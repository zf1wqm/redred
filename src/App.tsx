/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback } from 'react';
import {
  TRACKLIST,
  ALBUM_EDITIONS,
  type TrackItem,
  type AlbumEdition,
} from './data/albumData';
import { audioEngine } from './utils/audioEngine';
import { PageRedThread } from './components/TornEdges';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { TracklistSection } from './components/TracklistSection';
import { VisualGallerySection } from './components/VisualGallerySection';
import { MusicVideoSection } from './components/MusicVideoSection';
import { StreamingPurchaseSection } from './components/StreamingPurchaseSection';
import { StoreDrawer, type CartItem } from './components/StoreDrawer';
import { Footer } from './components/Footer';

export default function App() {
  const [activeTrack, setActiveTrack] = useState<TrackItem | null>(TRACKLIST[1]);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [activeAudioLabel, setActiveAudioLabel] = useState<string | null>(null);
  const [beatStep, setBeatStep] = useState(0);

  const [storeOpen, setStoreOpen] = useState(false);
  const [storeTab, setStoreTab] = useState<'online' | 'offline'>('online');
  const [cart, setCart] = useState<CartItem[]>([
    { edition: ALBUM_EDITIONS[0], quantity: 1 },
  ]);

  useEffect(() => {
    const currentUrl = window.location.origin + window.location.pathname;
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = currentUrl;

    const ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (ogUrl) {
      ogUrl.content = currentUrl;
    } else {
      const meta = document.createElement('meta');
      meta.setAttribute('property', 'og:url');
      meta.content = currentUrl;
      document.head.appendChild(meta);
    }
  }, []);

  useEffect(() => {
    const unsub = audioEngine.subscribe((step) => {
      setBeatStep(step);
    });
    return () => {
      unsub();
      audioEngine.stop();
    };
  }, []);

  const handleStopAudio = useCallback(() => {
    audioEngine.stop();
    setIsPlayingAudio(false);
    setActiveAudioLabel(null);
  }, []);

  const handleSelectTrack = useCallback(
    (track: TrackItem) => {
      if (isPlayingAudio && activeTrack?.number === track.number) {
        handleStopAudio();
        return;
      }
      setActiveTrack(track);
      setIsPlayingAudio(true);
      setActiveAudioLabel(`${track.number} ${track.title}`);
      audioEngine.playTrack(track.synthPreset, track.bpm);
    },
    [activeTrack, isPlayingAudio, handleStopAudio]
  );

  const handlePlayTrackNumber = useCallback(
    (trackNumber: string) => {
      const found = TRACKLIST.find((t) => t.number === trackNumber);
      if (!found) return;
      setActiveTrack(found);
      setIsPlayingAudio(true);
      setActiveAudioLabel(`${found.number} ${found.title}`);
      audioEngine.playTrack(found.synthPreset, found.bpm);
      const trackEl = document.getElementById('tracklist');
      if (trackEl) {
        trackEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    },
    []
  );

  const handleToggleLeadPreview = useCallback(() => {
    const leadTrack = TRACKLIST[1];
    handleSelectTrack(leadTrack);
  }, [handleSelectTrack]);

  const handleOpenStore = useCallback((tab: 'online' | 'offline') => {
    setStoreTab(tab);
    setStoreOpen(true);
  }, []);

  const handleAddToCart = useCallback((edition: AlbumEdition) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.edition.id === edition.id);
      if (existing) {
        return prev.map((item) =>
          item.edition.id === edition.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { edition, quantity: 1 }];
    });
  }, []);

  const handleUpdateQty = useCallback((id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.edition.id === id
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const handleRemoveItem = useCallback((id: string) => {
    setCart((prev) => prev.filter((item) => item.edition.id !== id));
  }, []);

  const handleClearCart = useCallback(() => {
    setCart([]);
  }, []);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="paper-canvas relative min-h-screen overflow-x-hidden text-[#111111]">
      {/* Scroll-drawn crimson ribbon winding across all sections */}
      <PageRedThread />

      <Header
        cartCount={cartCount}
        onOpenCart={() => handleOpenStore('online')}
        isPlayingAudio={isPlayingAudio}
        activeTrackTitle={activeAudioLabel}
        onStopAudio={handleStopAudio}
      />

      <main className="relative z-10">
        <HeroSection
          isPlayingLead={isPlayingAudio && activeTrack?.number === '02'}
          onToggleLeadPreview={handleToggleLeadPreview}
          onSelectTrack={handlePlayTrackNumber}
        />

        <AboutSection onPlayTrackNumber={handlePlayTrackNumber} />

        <TracklistSection
          activeTrack={activeTrack}
          isPlaying={isPlayingAudio}
          beatStep={beatStep}
          onSelectTrack={handleSelectTrack}
          onStopAudio={handleStopAudio}
        />

        <VisualGallerySection />

        <MusicVideoSection onStopAudio={handleStopAudio} />

        <StreamingPurchaseSection onOpenStore={handleOpenStore} />
      </main>

      <Footer />

      <StoreDrawer
        isOpen={storeOpen}
        initialTab={storeTab}
        cart={cart}
        onClose={() => setStoreOpen(false)}
        onAddToCart={handleAddToCart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
