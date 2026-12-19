import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { CAROUSEL_SLIDES, formatPrice } from '../data/restaurantData';
import { SafeImage } from './SafeImage';
import { SteamOverlay } from './AtmosphereEffects';

interface FoodCarouselProps {
  onAddById: (menuItemId: string) => void;
}

const SLIDE_INTERVAL_MS = 5500;

export function FoodCarousel({ onAddById }: FoodCarouselProps) {
  // Start on Special Mutton Biryani (index 1) so it looks immediately distinct from the Chicken Biryani Hero
  const [active, setActive] = useState(1);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'center center'],
  });

  // Cinema-shutter aperture expansion on the framed photo card only
  const cardClip = useTransform(
    scrollYProgress,
    [0, 0.85],
    ['inset(10% 10% 10% 10% round 28px)', 'inset(0% 0% 0% 0% round 20px)']
  );
  const cardScale = useTransform(scrollYProgress, [0, 1], [1.14, 1.0]);
  const copyX = useTransform(scrollYProgress, [0, 0.8], [-32, 0]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.55], [0, 1]);

  const next = useCallback(() => {
    setDirection(1);
    setActive((prev) => (prev + 1) % CAROUSEL_SLIDES.length);
  }, []);

  const prev = useCallback(() => {
    setDirection(-1);
    setActive((prev) => (prev - 1 + CAROUSEL_SLIDES.length) % CAROUSEL_SLIDES.length);
  }, []);

  const goTo = useCallback(
    (idx: number) => {
      setDirection(idx > active ? 1 : -1);
      setActive(idx);
    },
    [active]
  );

  useEffect(() => {
    if (isPaused) return;
    const id = window.setInterval(next, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [isPaused, next]);

  const slide = CAROUSEL_SLIDES[active];

  return (
    <section
      id="carousel"
      ref={sectionRef}
      aria-label="Featured biryani editorial showcase"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full overflow-hidden border-y border-[#D4AF37]/15 bg-[#15120F] py-20 md:py-28 px-5 md:px-10"
    >
      <div className="mx-auto max-w-7xl">
        {/* Compact section top bar */}
        <div className="mb-10 flex items-center justify-between gap-4 border-b border-[#F6F0E5]/10 pb-5">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[#D4AF37]" aria-hidden="true" />
            <span className="text-[12px] font-medium tracking-[0.14em] text-[#D4AF37]">
              Featured Biryanis
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="mr-2 text-[13px] tracking-[0.08em] text-[#C4B9A6] tabular-nums">
              0{active + 1} / 0{CAROUSEL_SLIDES.length}
            </span>
            <motion.button
              type="button"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              onClick={prev}
              aria-label="Previous dish"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F6F0E5]/20 bg-[#0B0A09]/40 text-[#F6F0E5] transition-colors hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0B0A09] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              <ChevronLeft className="h-4 w-4" />
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              onClick={next}
              aria-label="Next dish"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F6F0E5]/20 bg-[#0B0A09]/40 text-[#F6F0E5] transition-colors hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0B0A09] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              <ChevronRight className="h-4 w-4" />
            </motion.button>
          </div>
        </div>

        {/* Distinct Asymmetric Split Showcase (Editorial left + Framed Photo right) */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Crisp dark-canvas editorial info + dish details */}
          <motion.div
            style={{ x: copyX, opacity: copyOpacity }}
            className="order-2 lg:order-1 lg:col-span-5 flex flex-col will-change-transform"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="text-[12px] font-medium tracking-[0.12em] text-[#D4AF37]">
                  {slide.label}
                </p>

                <h2 className="mt-3 font-serif text-[clamp(2.4rem,4vw,3.6rem)] font-medium leading-[1.06] text-[#F6F0E5] text-balance">
                  {slide.title}
                </h2>

                <p className="mt-4 text-[15px] md:text-[16px] leading-relaxed text-[#C4B9A6] max-w-md">
                  {slide.subtitle}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-[#F6F0E5]/10 pt-6">
                  <div>
                    <span className="block text-[12px] text-[#C4B9A6]">Handi Price</span>
                    <span className="font-serif text-3xl font-medium text-[#F6F0E5] tabular-nums">
                      {formatPrice(slide.price)}
                    </span>
                  </div>

                  <motion.button
                    type="button"
                    whileHover={{ y: -2, scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => onAddById(slide.menuItemId)}
                    className="gold-shimmer inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#D4AF37] px-6 py-2.5 text-[13px] font-semibold tracking-[0.03em] text-[#0B0A09] whitespace-nowrap shrink-0 transition-colors hover:bg-[#E8CA68] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6F0E5]"
                  >
                    <Plus className="h-4 w-4" strokeWidth={2} />
                    <span>Add to Order</span>
                  </motion.button>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Auto-advance progress line */}
            <div
              aria-hidden="true"
              className="mt-8 h-[2px] w-full overflow-hidden rounded-full bg-[#F6F0E5]/10"
            >
              {!isPaused && (
                <motion.div
                  key={`carousel-progress-${active}`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: SLIDE_INTERVAL_MS / 1000, ease: 'linear' }}
                  style={{ transformOrigin: 'left center' }}
                  className="h-full w-full bg-[#D4AF37]"
                />
              )}
              {isPaused && <div className="h-full w-full bg-[#D4AF37]/50" />}
            </div>

            {/* Interactive 5-dish thumbnail selector strip */}
            <div
              aria-label="Choose featured biryani"
              className="mt-6 grid grid-cols-5 gap-2.5"
            >
              {CAROUSEL_SLIDES.map((item, idx) => {
                const isSelected = idx === active;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => goTo(idx)}
                    aria-label={`Select ${item.title}`}
                    aria-pressed={isSelected}
                    className={`group relative aspect-[4/3] overflow-hidden rounded-lg transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                      isSelected
                        ? 'ring-2 ring-[#D4AF37] scale-[1.03]'
                        : 'opacity-50 hover:opacity-90 ring-1 ring-white/10'
                    }`}
                  >
                    <SafeImage
                      framing={item.image}
                      className="h-full w-full"
                      imgClassName="transition-transform duration-500 group-hover:scale-110"
                    />
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Right Column: Framed Floating Dish Photograph */}
          <div className="order-1 lg:order-2 lg:col-span-7">
            <motion.div
              style={{ clipPath: cardClip }}
              className="relative aspect-[16/11] w-full overflow-hidden rounded-[20px] bg-[#0B0A09] ring-1 ring-[#D4AF37]/25 shadow-[0_30px_70px_-24px_rgba(0,0,0,0.85)] will-change-transform"
            >
              <motion.div
                style={{ scale: cardScale }}
                className="absolute inset-0 will-change-transform"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={slide.id}
                    initial={{ opacity: 0.25, x: direction * 40, scale: 1.07 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0.2, x: direction * -32, scale: 0.98 }}
                    transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full w-full"
                  >
                    <SafeImage
                      framing={slide.image}
                      className="h-full w-full"
                      loading="eager"
                    />
                  </motion.div>
                </AnimatePresence>
              </motion.div>

              <SteamOverlay intensity="subtle" />

              {/* Subtle bottom vignette inside frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0B0A09]/70 to-transparent"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
