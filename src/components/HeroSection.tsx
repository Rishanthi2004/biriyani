import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ChevronDown } from 'lucide-react';
import { HERO_SLIDES } from '../data/restaurantData';
import { AmbientGlow, FloatingSpices, SteamOverlay } from './AtmosphereEffects';

interface HeroSectionProps {
  onOrderNow: () => void;
}

const HEADLINE_WORDS = ['A', 'Taste', 'Worth', 'Remembering.'];
const SLIDE_DURATION_MS = 6500;

export function HeroSection({ onOrderNow }: HeroSectionProps) {
  const [slideIndex, setSlideIndex] = useState(0);
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.18]);
  const bgFilter = useTransform(scrollYProgress, [0, 0.85], ['blur(0px)', 'blur(7px)']);
  const lineLeftX = useTransform(scrollYProgress, [0, 0.75], ['0%', '-18%']);
  const lineRightX = useTransform(scrollYProgress, [0, 0.75], ['0%', '18%']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);
  const hintOpacity = useTransform(scrollYProgress, [0, 0.18], [1, 0]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[slideIndex];

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative flex min-h-screen w-full items-end md:items-center overflow-hidden bg-[#0B0A09] pt-24 pb-20 md:py-28"
    >
      {/* Cinematic full-screen background with scroll blur & aperture zoom */}
      <motion.div
        style={{ y: bgY, scale: bgScale, filter: bgFilter }}
        className="absolute inset-0 will-change-transform"
      >
        <AnimatePresence mode="sync">
          <motion.img
            key={currentSlide.src}
            src={currentSlide.src}
            alt={currentSlide.alt}
            referrerPolicy="no-referrer"
            initial={{ opacity: 0, scale: 1.09 }}
            animate={{ opacity: 1, scale: 1.01 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.25, ease: 'easeInOut' },
              scale: { duration: 7.5, ease: [0.16, 1, 0.3, 1] },
            }}
            className="absolute inset-0 h-full w-full object-cover object-[50%_52%]"
          />
        </AnimatePresence>
      </motion.div>

      {/* Measured contrast scrims */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#0B0A09]/92 via-[#0B0A09]/56 to-[#0B0A09]/35"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#0B0A09] via-transparent to-[#0B0A09]/50"
      />

      {/* Ambient drifting light, rising steam, and floating spice motes */}
      <AmbientGlow className="left-[-8%] top-[18%] h-[420px] w-[420px]" />
      <AmbientGlow className="right-[10%] bottom-[12%] h-[360px] w-[360px]" />
      <SteamOverlay intensity="rich" className="left-[18%] md:left-[38%]" />
      <FloatingSpices />

      {/* Main focal copy with horizontal parting split on scroll */}
      <motion.div
        style={{ opacity: textOpacity }}
        className="relative z-10 mx-auto w-full max-w-7xl px-5 md:px-10 will-change-transform"
      >
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="mb-5 flex items-center gap-3"
          >
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: 'left center' }}
              className="h-px w-8 bg-[#D4AF37]"
              aria-hidden="true"
            />
            <p className="text-[13px] font-medium tracking-[0.14em] text-[#D4AF37]">
              Zafraan · Royal Dum Biryani House
            </p>
          </motion.div>

          <h1 className="font-serif text-[clamp(3rem,6.5vw,5.25rem)] font-medium leading-[1.03] tracking-[-0.015em] text-[#F6F0E5] text-balance">
            {HEADLINE_WORDS.map((word, idx) => (
              <motion.span
                key={word}
                style={{ x: idx < 2 ? lineLeftX : lineRightX }}
                className="inline-block overflow-hidden mr-[0.26em] align-top will-change-transform"
              >
                <motion.span
                  initial={{ y: '110%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.82,
                    delay: 0.16 + idx * 0.09,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="inline-block"
                >
                  {word}
                </motion.span>
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.56, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 max-w-lg text-[16px] md:text-[18px] leading-relaxed text-[#E3D9C7]"
          >
            Experience the Royal Taste of Authentic Biryani.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.68, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <motion.a
              href="#menu"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="gold-shimmer inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#D4AF37] px-8 py-3 text-[14px] font-semibold tracking-[0.03em] text-[#0B0A09] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#E8CA68] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6F0E5]"
            >
              Explore Menu
            </motion.a>
            <motion.button
              type="button"
              onClick={onOrderNow}
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#F6F0E5]/35 bg-[#0B0A09]/45 px-7 py-3 text-[14px] font-medium tracking-[0.03em] text-[#F6F0E5] whitespace-nowrap shrink-0 backdrop-blur-sm transition-colors duration-200 hover:border-[#D4AF37] hover:text-[#D4AF37] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              <span>Order Now</span>
              <ArrowDownRight className="h-4 w-4" strokeWidth={1.75} />
            </motion.button>
          </motion.div>
        </div>
      </motion.div>

      {/* Subtle floating scroll cue */}
      <motion.a
        href="#carousel"
        aria-label="Scroll to featured biryanis"
        style={{ opacity: hintOpacity }}
        className="bob-slow hidden md:flex absolute bottom-9 left-1/2 -translate-x-1/2 z-10 flex-col items-center gap-1.5 text-[#E3D9C7]/80 hover:text-[#D4AF37] transition-colors"
      >
        <span className="text-[11px] tracking-[0.14em]">Scroll</span>
        <ChevronDown className="h-4 w-4" strokeWidth={1.75} />
      </motion.a>

      {/* Slide indicator strip with animated progress bar */}
      <div className="absolute bottom-8 inset-x-0 z-10 mx-auto flex max-w-7xl items-center justify-between px-5 md:px-10">
        <div className="flex items-center gap-3">
          {HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.src}
              type="button"
              aria-label={`View hero image ${idx + 1}`}
              onClick={() => setSlideIndex(idx)}
              className={`relative h-0.5 overflow-hidden transition-all duration-500 ${
                idx === slideIndex
                  ? 'w-12 bg-[#F6F0E5]/25'
                  : 'w-5 bg-[#F6F0E5]/30 hover:bg-[#F6F0E5]/60'
              }`}
            >
              {idx === slideIndex && (
                <motion.span
                  key={`hero-bar-${slideIndex}`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: SLIDE_DURATION_MS / 1000, ease: 'linear' }}
                  style={{ transformOrigin: 'left center' }}
                  className="absolute inset-0 bg-[#D4AF37]"
                />
              )}
            </button>
          ))}
        </div>
        <p className="hidden sm:block text-[12px] tracking-[0.08em] text-[#C4B9A6] tabular-nums">
          0{slideIndex + 1} / 0{HERO_SLIDES.length}
        </p>
      </div>
    </section>
  );
}
