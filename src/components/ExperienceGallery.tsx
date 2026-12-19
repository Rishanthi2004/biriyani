import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { GALLERY_FRAMES } from '../data/restaurantData';
import { SafeImage } from './SafeImage';
import { AmbientGlow } from './AtmosphereEffects';

const RIBBON_PHRASES = [
  'Aged Saffron Basmati',
  'Sealed Copper Handi',
  'Slow Charcoal Dum',
  'Whole Roasted Spices',
  'Fresh Mint & Rosewater',
  'Clay Oven Tandoor',
];

export function ExperienceGallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Scroll-driven horizontal camera dolly & opposing ribbon shift
  const galleryScrollX = useTransform(scrollYProgress, [0, 1], ['6%', '-18%']);
  const ribbonScrollX = useTransform(scrollYProgress, [0, 1], ['-16%', '8%']);
  const headingScale = useTransform(scrollYProgress, [0, 0.35], [0.92, 1]);
  const headingOpacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

  const ribbonItems = [...RIBBON_PHRASES, ...RIBBON_PHRASES, ...RIBBON_PHRASES];

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative w-full overflow-hidden border-t border-[#D4AF37]/12 bg-[#0B0A09] py-20 md:py-28"
    >
      <AmbientGlow className="left-[20%] top-[10%] h-[420px] w-[420px]" />

      <motion.div
        style={{ scale: headingScale, opacity: headingOpacity }}
        className="relative z-10 mx-auto max-w-7xl px-5 md:px-10 mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between will-change-transform"
      >
        <div>
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[#D4AF37]" aria-hidden="true" />
            <p className="text-[12px] font-medium tracking-[0.14em] text-[#D4AF37]">
              Restaurant Experience
            </p>
          </div>
          <h2 className="mt-2.5 font-serif text-[clamp(2.2rem,4vw,3.5rem)] font-medium leading-[1.08] text-[#F6F0E5] text-balance">
            Dine in Warm Quiet Luxury
          </h2>
        </div>
        <p className="max-w-sm text-[14px] leading-relaxed text-[#C4B9A6]">
          Carved brass jaali screens, dark walnut tables, and glowing amber candlelight
          crafted for lingering evenings.
        </p>
      </motion.div>

      {/* Scroll-driven horizontal dolly photography track */}
      <div className="relative z-10 w-full overflow-hidden py-2">
        <motion.div
          style={{ x: galleryScrollX }}
          className="flex w-max gap-6 px-6 will-change-transform"
        >
          {GALLERY_FRAMES.map((frame, index) => (
            <motion.figure
              key={`${frame.id}-${index}`}
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="group relative w-[300px] sm:w-[380px] lg:w-[440px] shrink-0 overflow-hidden rounded-xl bg-[#15120F] ring-1 ring-white/5 hover:ring-[#D4AF37]/40 transition-shadow hover:shadow-[0_24px_45px_-20px_rgba(212,175,55,0.22)]"
            >
              <div className="aspect-[16/10] w-full overflow-hidden">
                <SafeImage
                  framing={frame.image}
                  className="h-full w-full"
                  imgClassName="transition-transform duration-700 ease-out group-hover:scale-110"
                />
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0A09]/88 via-[#0B0A09]/18 to-transparent"
              />
              <figcaption className="absolute inset-x-0 bottom-0 p-5 transition-transform duration-300 ease-out group-hover:-translate-y-1">
                <h3 className="font-serif text-[22px] font-medium text-[#F6F0E5] transition-colors group-hover:text-[#E8CA68]">
                  {frame.title}
                </h3>
                <p className="mt-0.5 text-[13px] text-[#C4B9A6]">{frame.caption}</p>
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </div>

      {/* Scroll-driven opposing culinary typography ribbon */}
      <div
        aria-hidden="true"
        className="relative z-10 mt-16 w-full overflow-hidden border-y border-[#D4AF37]/15 py-5"
      >
        <motion.div
          style={{ x: ribbonScrollX }}
          className="flex w-max items-center gap-10 will-change-transform"
        >
          {ribbonItems.map((phrase, idx) => (
            <span
              key={`${phrase}-${idx}`}
              className="inline-flex items-center gap-10 font-serif text-xl sm:text-2xl italic tracking-[0.02em] text-[#E3D9C7]/65 whitespace-nowrap"
            >
              <span>{phrase}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]/60" />
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
