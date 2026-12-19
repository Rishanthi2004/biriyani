import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { label: 'Showcase', href: '#carousel' },
  { label: 'Menu', href: '#menu' },
  { label: 'Signature', href: '#signature' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ cartCount, onOpenCart }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#FAF7F2]/94 backdrop-blur-md border-b border-[#997115]/15 shadow-[0_6px_24px_-18px_rgba(28,23,18,0.22)]'
            : 'bg-gradient-to-b from-[#1C1712]/65 to-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 md:h-20 max-w-7xl items-center justify-between gap-8 px-5 md:px-10">
          {/* Zone 1: Single text wordmark */}
          <a
            href="#top"
            className={`font-serif text-2xl md:text-[28px] font-semibold tracking-[0.06em] whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#997115] ${
              scrolled ? 'text-[#1C1712]' : 'text-[#FAF7F2]'
            }`}
          >
            {RESTAURANT_INFO.brand}
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Primary navigation"
            className={`hidden md:flex items-center gap-8 text-[14px] font-medium tracking-[0.02em] transition-colors ${
              scrolled ? 'text-[#5E5448]' : 'text-[#FAF7F2]/88'
            }`}
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:transition-all after:duration-300 hover:after:w-full focus-visible:outline-none ${
                  scrolled
                    ? 'hover:text-[#1C1712] after:bg-[#997115]'
                    : 'hover:text-[#FAF7F2] after:bg-[#E4C361]'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open order cart with ${cartCount} items`}
              className={`group inline-flex min-h-[40px] items-center gap-2 rounded-full border px-4 py-2 text-[13px] font-medium tracking-[0.02em] whitespace-nowrap shrink-0 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#997115] ${
                scrolled
                  ? 'border-[#1C1712]/25 bg-[#FFFFFF]/90 text-[#1C1712] hover:border-[#1C1712] hover:bg-[#1C1712] hover:text-[#FAF7F2]'
                  : 'border-[#E4C361]/55 bg-[#1C1712]/45 text-[#FAF7F2] backdrop-blur-sm hover:border-[#E4C361] hover:bg-[#E4C361] hover:text-[#1C1712]'
              }`}
            >
              <ShoppingBag className="h-4 w-4 shrink-0" strokeWidth={1.75} />
              <span>Order Bag</span>
              {cartCount > 0 && (
                <span className="tabular-nums font-semibold">({cartCount})</span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className={`md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors ${
                scrolled
                  ? 'border-[#1C1712]/20 bg-[#FFFFFF] text-[#1C1712]'
                  : 'border-[#FAF7F2]/30 bg-[#1C1712]/50 text-[#FAF7F2]'
              }`}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 top-16 z-30 border-b border-[#997115]/15 bg-[#FAF7F2]/98 backdrop-blur-xl px-6 py-6 md:hidden shadow-lg"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-3 font-serif text-2xl text-[#1C1712] border-b border-[#1C1712]/8 transition-colors hover:text-[#997115]"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
