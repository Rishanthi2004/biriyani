import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { CUSTOMER_REVIEWS } from '../data/restaurantData';
import { AmbientGlow, FloatingSpices } from './AtmosphereEffects';

const REVIEW_INTERVAL_MS = 6000;

export function ReviewsSection() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'center center'],
  });

  // Recessed depth zoom-out stage with opposing drift on quote marks
  const stageScale = useTransform(scrollYProgress, [0, 1], [0.86, 1]);
  const stageOpacity = useTransform(scrollYProgress, [0, 0.55], [0.35, 1]);
  const stageRadius = useTransform(scrollYProgress, [0, 1], ['40px', '18px']);
  const topMarkY = useTransform(scrollYProgress, [0, 1], [-24, 0]);
  const bottomMarkY = useTransform(scrollYProgress, [0, 1], [24, 0]);

  const next = useCallback(() => {
    setDirection(1);
    setIndex((prev) => (prev + 1) % CUSTOMER_REVIEWS.length);
  }, []);

  const prev = useCallback(() => {
    setDirection(-1);
    setIndex((prev) => (prev - 1 + CUSTOMER_REVIEWS.length) % CUSTOMER_REVIEWS.length);
  }, []);

  const goTo = useCallback(
    (idx: number) => {
      setDirection(idx > index ? 1 : -1);
      setIndex(idx);
    },
    [index]
  );

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(next, REVIEW_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [paused, next]);

  const review = CUSTOMER_REVIEWS[index];

  return (
    <section
      id="reviews"
      ref={sectionRef}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative w-full overflow-hidden border-t border-[#D4AF37]/12 bg-[#0B0A09] py-20 md:py-28 px-5 md:px-10"
    >
      <motion.div
        style={{ scale: stageScale, opacity: stageOpacity, borderRadius: stageRadius }}
        className="relative mx-auto max-w-5xl overflow-hidden border border-[#D4AF37]/18 bg-[#15120F] px-6 py-16 md:px-14 md:py-24 will-change-transform"
      >
        <AmbientGlow className="left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[420px] w-[420px]" />
        <FloatingSpices className="opacity-35" />

        {/* Subtle opposing scroll-linked corner quote flourishes */}
        <motion.span
          aria-hidden="true"
          style={{ y: topMarkY }}
          className="pointer-events-none absolute top-6 left-8 font-serif text-7xl text-[#D4AF37]/20 select-none will-change-transform"
        >
          “
        </motion.span>
        <motion.span
          aria-hidden="true"
          style={{ y: bottomMarkY }}
          className="pointer-events-none absolute bottom-4 right-8 font-serif text-7xl text-[#D4AF37]/20 select-none will-change-transform"
        >
          ”
        </motion.span>

        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <p className="text-[12px] font-medium tracking-[0.14em] text-[#D4AF37]">
            Guest Impressions
          </p>

          <div className="mt-8 min-h-[240px] flex flex-col items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={review.id}
                initial={{ opacity: 0, x: direction * 28, y: 8 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                exit={{ opacity: 0, x: direction * -28, y: -6 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center"
              >
                <div
                  className="flex items-center gap-1.5 text-[#D4AF37]"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <motion.span
                      key={i}
                      initial={{ scale: 0, rotate: -25, opacity: 0 }}
                      animate={{ scale: 1, rotate: 0, opacity: 1 }}
                      transition={{
                        duration: 0.35,
                        delay: 0.08 + i * 0.06,
                        type: 'spring',
                        stiffness: 380,
                        damping: 20,
                      }}
                    >
                      <Star className="h-4 w-4 fill-[#D4AF37]" strokeWidth={1.5} />
                    </motion.span>
                  ))}
                </div>

                <blockquote className="mt-7 font-serif text-[clamp(1.6rem,3vw,2.35rem)] italic font-normal leading-[1.35] text-[#F6F0E5] text-balance">
                  “{review.quote}”
                </blockquote>

                <div className="mt-8 text-center">
                  <p className="text-[15px] font-medium text-[#F6F0E5]">{review.author}</p>
                  <p className="mt-0.5 text-[13px] text-[#C4B9A6]">{review.role}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls with animated auto-progress bar */}
          <div className="mt-10 flex items-center justify-center gap-5">
            <motion.button
              type="button"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              onClick={prev}
              aria-label="Previous customer review"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F6F0E5]/20 text-[#F6F0E5] transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              <ChevronLeft className="h-4 w-4" />
            </motion.button>

            <div className="flex items-center gap-2">
              {CUSTOMER_REVIEWS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`View review by ${item.author}`}
                  onClick={() => goTo(idx)}
                  className={`relative h-1 overflow-hidden rounded-full transition-all duration-300 ${
                    idx === index
                      ? 'w-10 bg-[#F6F0E5]/20'
                      : 'w-2.5 bg-[#F6F0E5]/25 hover:bg-[#F6F0E5]/55'
                  }`}
                >
                  {idx === index && !paused && (
                    <motion.span
                      key={`rev-progress-${index}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: REVIEW_INTERVAL_MS / 1000, ease: 'linear' }}
                      style={{ transformOrigin: 'left center' }}
                      className="absolute inset-0 bg-[#D4AF37]"
                    />
                  )}
                  {idx === index && paused && (
                    <span className="absolute inset-0 bg-[#D4AF37]" />
                  )}
                </button>
              ))}
            </div>

            <motion.button
              type="button"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              onClick={next}
              aria-label="Next customer review"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F6F0E5]/20 text-[#F6F0E5] transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              <ChevronRight className="h-4 w-4" />
            </motion.button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
