import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useScroll,
  useSpring,
} from 'framer-motion';
import { ArrowUp, Check } from 'lucide-react';
import { MENU_ITEMS, type MenuItem } from './data/restaurantData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FoodCarousel } from './components/FoodCarousel';
import { MenuSection } from './components/MenuSection';
import { SignatureShowcase } from './components/SignatureShowcase';
import { ExperienceGallery } from './components/ExperienceGallery';
import { ReviewsSection } from './components/ReviewsSection';
import { CartDrawer, type CartEntry } from './components/CartDrawer';
import { Footer } from './components/Footer';

const CART_STORAGE_KEY = 'zafraan_order_bag_v1';

function loadInitialCart(): Record<string, number> {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
      return {};
    }
    const validIds = new Set(MENU_ITEMS.map((item) => item.id));
    const cleaned: Record<string, number> = {};
    for (const [key, val] of Object.entries(parsed as Record<string, unknown>)) {
      if (validIds.has(key) && typeof val === 'number' && Number.isFinite(val) && val > 0) {
        cleaned[key] = Math.floor(val);
      }
    }
    return cleaned;
  } catch {
    return {};
  }
}

export default function App() {
  const [quantities, setQuantities] = useState<Record<string, number>>(loadInitialCart);
  const [cartOpen, setCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const toastTimerRef = useRef<number | null>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 560);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(quantities));
    } catch {
      // Ignore storage quota errors in private browsing
    }
  }, [quantities]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && cartOpen) {
        setCartOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [cartOpen]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2400);
  }, []);

  const handleAddItem = useCallback(
    (item: MenuItem, openDrawer = false) => {
      setQuantities((prev) => ({
        ...prev,
        [item.id]: (prev[item.id] ?? 0) + 1,
      }));
      if (openDrawer) {
        setCartOpen(true);
      } else {
        showToast(`${item.name} added to bag`);
      }
    },
    [showToast]
  );

  const handleAddById = useCallback(
    (menuItemId: string, openDrawer = false) => {
      const found = MENU_ITEMS.find((item) => item.id === menuItemId);
      if (found) {
        handleAddItem(found, openDrawer);
      }
    },
    [handleAddItem]
  );

  const handleDecrement = useCallback((itemId: string) => {
    setQuantities((prev) => {
      const current = prev[itemId] ?? 0;
      if (current <= 1) {
        const next = { ...prev };
        delete next[itemId];
        return next;
      }
      return { ...prev, [itemId]: current - 1 };
    });
  }, []);

  const handleRemove = useCallback((itemId: string) => {
    setQuantities((prev) => {
      const next = { ...prev };
      delete next[itemId];
      return next;
    });
  }, []);

  const handleClearCart = useCallback(() => {
    setQuantities({});
  }, []);

  const handleOrderNow = useCallback(() => {
    const totalItems = Object.values(quantities).reduce((sum, n) => sum + n, 0);
    if (totalItems > 0) {
      setCartOpen(true);
      return;
    }
    document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
  }, [quantities]);

  const cartEntries: CartEntry[] = useMemo(() => {
    return MENU_ITEMS.filter((item) => (quantities[item.id] ?? 0) > 0).map((item) => ({
      item,
      quantity: quantities[item.id],
    }));
  }, [quantities]);

  const cartCount = useMemo(
    () => cartEntries.reduce((sum, entry) => sum + entry.quantity, 0),
    [cartEntries]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full bg-[#0B0A09] text-[#F6F0E5]">
        {/* Thin golden scroll progress bar gliding across top edge */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX, transformOrigin: '0% 50%' }}
          className="fixed inset-x-0 top-0 z-50 h-[2px] bg-gradient-to-r from-[#A68421] via-[#D4AF37] to-[#E8CA68] pointer-events-none"
        />

        <Navbar cartCount={cartCount} onOpenCart={() => setCartOpen(true)} />

        <main>
          <HeroSection onOrderNow={handleOrderNow} />
          <FoodCarousel onAddById={(id) => handleAddById(id)} />
          <MenuSection
            quantities={quantities}
            onAdd={(item) => handleAddItem(item)}
            onDecrement={handleDecrement}
          />
          <SignatureShowcase
            onOrderSignature={() => handleAddById('special-mutton-biryani', true)}
          />
          <ExperienceGallery />
          <ReviewsSection />
        </main>

        <Footer />

        <CartDrawer
          open={cartOpen}
          entries={cartEntries}
          onClose={() => setCartOpen(false)}
          onAdd={(item) => handleAddItem(item)}
          onDecrement={handleDecrement}
          onRemove={handleRemove}
          onClear={handleClearCart}
        />

        {/* Subtle added-to-bag toast notification */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 inline-flex items-center gap-2.5 rounded-full border border-[#D4AF37]/40 bg-[#15120F]/95 px-5 py-2.5 text-[13px] font-medium text-[#F6F0E5] shadow-2xl backdrop-blur-md whitespace-nowrap"
            >
              <Check className="h-4 w-4 text-[#D4AF37]" strokeWidth={2.25} />
              <span>{toastMessage}</span>
              <button
                type="button"
                onClick={() => {
                  setToastMessage(null);
                  setCartOpen(true);
                }}
                className="ml-1.5 font-semibold text-[#D4AF37] underline-offset-4 hover:underline"
              >
                View Bag
              </button>
            </motion.div>
          )}
        </AnimatePresence>
        {/* Subtle floating back-to-top button */}
        <AnimatePresence>
          {showBackToTop && !cartOpen && (
            <motion.button
              type="button"
              aria-label="Scroll back to top"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              initial={{ opacity: 0, scale: 0.8, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 16 }}
              whileHover={{ y: -3, scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="fixed bottom-6 right-6 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/45 bg-[#15120F]/90 text-[#D4AF37] shadow-2xl backdrop-blur-md transition-colors hover:bg-[#D4AF37] hover:text-[#0B0A09] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              <ArrowUp className="h-4 w-4" strokeWidth={2} />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
