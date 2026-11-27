import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  MapPin,
  Clock,
  CheckCircle2,
} from 'lucide-react';
import {
  ALBUM_EDITIONS,
  OFFLINE_STORES,
  type AlbumEdition,
} from '../data/albumData';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';

export interface CartItem {
  edition: AlbumEdition;
  quantity: number;
}

interface StoreDrawerProps {
  isOpen: boolean;
  initialTab: 'online' | 'offline';
  cart: CartItem[];
  onClose: () => void;
  onAddToCart: (edition: AlbumEdition) => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

export function StoreDrawer({
  isOpen,
  initialTab,
  cart,
  onClose,
  onAddToCart,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: StoreDrawerProps) {
  const [activeTab, setActiveTab] = useState<'online' | 'offline'>(initialTab);
  const [orderDone, setOrderDone] = useState(false);

  useBodyScrollLock(isOpen);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab, isOpen]);

  useEffect(() => {
    if (!isOpen) {
      setOrderDone(false);
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const subtotal = cart.reduce(
    (sum, item) => sum + item.edition.price * item.quantity,
    0
  );
  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleCheckout = () => {
    if (cart.length === 0) return;
    setOrderDone(true);
    onClearCart();
  };

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex justify-end overscroll-contain bg-black/60 backdrop-blur-xs"
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-lg flex-col bg-[#F7F7F7] text-[#111111] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-black/10 bg-white px-6 py-5">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[#E60012]" />
                <h3 className="font-display-wide text-sm font-bold tracking-tight">
                  CORTIS ALBUM STORE
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close store drawer"
                className="flex h-9 w-9 items-center justify-center text-[#111111] transition-colors hover:text-[#E60012]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Channel Tabs */}
            <div className="grid grid-cols-2 border-b border-black/10 bg-white">
              <button
                type="button"
                onClick={() => setActiveTab('online')}
                className={`py-3 text-xs font-bold tracking-[0.08em] transition-colors ${
                  activeTab === 'online'
                    ? 'border-b-2 border-[#E60012] text-[#E60012]'
                    : 'text-black/50 hover:text-[#111111]'
                }`}
              >
                ONLINE SHOP ({totalCount})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('offline')}
                className={`py-3 text-xs font-bold tracking-[0.08em] transition-colors ${
                  activeTab === 'offline'
                    ? 'border-b-2 border-[#E60012] text-[#E60012]'
                    : 'text-black/50 hover:text-[#111111]'
                }`}
              >
                OFFLINE STORE
              </button>
            </div>

            {/* Drawer Body */}
            <div className="flex-1 overflow-y-auto p-6">
              {activeTab === 'online' ? (
                <div className="space-y-7">
                  {orderDone && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-start gap-3 border border-[#E60012]/30 bg-white p-4"
                    >
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#E60012]" />
                      <div>
                        <p className="text-sm font-bold text-[#111111]">
                          주문이 접수되었습니다
                        </p>
                        <p className="mt-0.5 text-xs text-black/65">
                          CORTIS 2nd EP &apos;GREENGREEN&apos; 예약 주문이 장바구니에서 정상 처리되었습니다.
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {/* Editions Catalog */}
                  <div>
                    <h4 className="text-xs font-bold tracking-[0.1em] text-black/55">
                      2ND EP ALBUM EDITIONS
                    </h4>
                    <div className="mt-3 space-y-3">
                      {ALBUM_EDITIONS.map((edition) => (
                        <div
                          key={edition.id}
                          className="flex items-center gap-4 border border-black/10 bg-white p-3.5 transition-colors hover:border-black/25"
                        >
                          <img
                            src={edition.image}
                            alt={edition.name}
                            referrerPolicy="no-referrer"
                            className="h-20 w-20 shrink-0 border-2 border-[#E60012] bg-black object-cover"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-bold text-[#111111]">
                              {edition.name}
                            </p>
                            <p className="mt-0.5 line-clamp-1 text-xs text-black/60">
                              {edition.subtitle}
                            </p>
                            <p className="mt-1 text-[11px] text-black/45">
                              {edition.inclusions}
                            </p>
                            <div className="mt-2.5 flex items-center justify-between gap-2">
                              <span className="font-mono-num text-sm font-bold text-[#111111]">
                                ₩{edition.price.toLocaleString()}
                              </span>
                              <button
                                type="button"
                                onClick={() => {
                                  setOrderDone(false);
                                  onAddToCart(edition);
                                }}
                                className="bg-[#111111] px-3 py-1.5 text-[11px] font-bold tracking-wider text-white transition-colors hover:bg-[#E60012]"
                              >
                                + ADD
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Active Cart Items */}
                  <div>
                    <h4 className="text-xs font-bold tracking-[0.1em] text-black/55">
                      YOUR BAG ({totalCount})
                    </h4>
                    {cart.length === 0 ? (
                      <div className="mt-3 border border-dashed border-black/15 bg-white/70 px-4 py-8 text-center text-xs text-black/50">
                        장바구니가 비어 있습니다. 위 앨범 에디션을 담아보세요.
                      </div>
                    ) : (
                      <div className="mt-3 space-y-2.5">
                        {cart.map((item) => (
                          <div
                            key={item.edition.id}
                            className="flex items-center justify-between gap-3 border border-black/10 bg-white px-4 py-3"
                          >
                            <div className="min-w-0">
                              <p className="truncate text-xs font-bold text-[#111111]">
                                {item.edition.name}
                              </p>
                              <p className="font-mono-num mt-0.5 text-xs text-black/55">
                                ₩
                                {(
                                  item.edition.price * item.quantity
                                ).toLocaleString()}
                              </p>
                            </div>
                            <div className="flex shrink-0 items-center gap-2">
                              <button
                                type="button"
                                aria-label="Decrease quantity"
                                onClick={() =>
                                  onUpdateQty(item.edition.id, -1)
                                }
                                className="flex h-7 w-7 items-center justify-center border border-black/15 text-[#111111] hover:border-[#E60012] hover:text-[#E60012]"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="font-mono-num w-5 text-center text-xs font-bold">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                aria-label="Increase quantity"
                                onClick={() => onUpdateQty(item.edition.id, 1)}
                                className="flex h-7 w-7 items-center justify-center border border-black/15 text-[#111111] hover:border-[#E60012] hover:text-[#E60012]"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                              <button
                                type="button"
                                aria-label="Remove item"
                                onClick={() => onRemoveItem(item.edition.id)}
                                className="ml-1 flex h-7 w-7 items-center justify-center text-black/40 hover:text-[#E60012]"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <p className="text-xs leading-relaxed text-black/65">
                    오프라인 팝업 및 주요 레코드 스토어에서 실물 앨범과 한정 럭키드로우 특전을 만나보실 수 있습니다.
                  </p>
                  {OFFLINE_STORES.map((store) => (
                    <div
                      key={store.id}
                      className="border border-black/10 bg-white p-4"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-bold tracking-wider text-[#E60012]">
                          {store.city}
                        </span>
                        <span className="text-[11px] font-medium text-black/50">
                          {store.stockNote}
                        </span>
                      </div>
                      <h4 className="mt-1.5 text-sm font-bold text-[#111111]">
                        {store.name}
                      </h4>
                      <div className="mt-2.5 space-y-1 text-xs text-black/65">
                        <p className="flex items-center gap-2">
                          <MapPin className="h-3.5 w-3.5 shrink-0 text-black/40" />
                          <span>{store.address}</span>
                        </p>
                        <p className="flex items-center gap-2">
                          <Clock className="h-3.5 w-3.5 shrink-0 text-black/40" />
                          <span>{store.hours}</span>
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer Checkout Bar */}
            {activeTab === 'online' && (
              <div className="border-t border-black/10 bg-white px-6 py-5">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-black/65">TOTAL</span>
                  <span className="font-mono-num text-lg font-bold text-[#111111]">
                    ₩{subtotal.toLocaleString()}
                  </span>
                </div>
                <button
                  type="button"
                  disabled={cart.length === 0}
                  onClick={handleCheckout}
                  className="mt-4 w-full bg-[#0B0B0B] py-3.5 text-xs font-bold tracking-[0.12em] text-white transition-colors hover:bg-[#E60012] disabled:cursor-not-allowed disabled:bg-black/25"
                >
                  CHECKOUT NOW
                </button>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
