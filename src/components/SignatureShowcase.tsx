import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { IMAGES, formatPrice } from '../data/restaurantData';
import { AmbientGlow, FloatingSpices, SteamOverlay } from './AtmosphereEffects';

interface SignatureShowcaseProps {
  onOrderSignature: () => void;
}

export function SignatureShowcase({ onOrderSignature }: SignatureShowcaseProps) {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Opposing horizontal split doors tied to vertical scroll
  const leftDoorX = useTransform(scrollYProgress, [0, 0.45], ['-8%', '0%']);
  const imgClip = useTransform(
    scrollYProgress,
    [0, 0.42],
    ['inset(0% 22% 0% 0%)', 'inset(0% 0% 0% 0%)']
  );
  const rightDoorX = useTransform(scrollYProgress, [0, 0.45], ['10%', '0%']);
  const rightOpacity = useTransform(scrollYProgress, [0.05, 0.35], [0, 1]);
  const crestRotate = useTransform(scrollYProgress, [0, 1], [0, 160]);

  return (
    <section
      id="signature"
      ref={sectionRef}
      className="relative w-full overflow-hidden border-t border-[#D4AF37]/12 bg-[#15120F]"
    >
      <AmbientGlow className="right-[-6%] bottom-[-10%] h-[420px] w-[420px]" />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch lg:grid-cols-12">
        {/* Left door: curtain-wipe image with scroll-rotating brass seal */}
        <motion.div
          style={{ x: leftDoorX, clipPath: imgClip }}
          className="relative min-h-[420px] sm:min-h-[520px] lg:col-span-7 lg:min-h-[660px] overflow-hidden bg-[#0B0A09] will-change-transform"
        >
          <img
            src={IMAGES.muttonBiryani}
            alt="Zafraan Signature Special Mutton Dum Biryani steaming in dark bronze handi"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center transition-transform duration-1000 ease-out hover:scale-105"
          />
          <SteamOverlay intensity="rich" />
          <FloatingSpices />

          {/* Subtle scroll-rotating circular brass seal */}
          <motion.div
            aria-hidden="true"
            style={{ rotate: crestRotate }}
            className="pointer-events-none absolute bottom-7 left-7 hidden sm:flex h-24 w-24 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-[#0B0A09]/45 backdrop-blur-sm"
          >
            <span className="h-[82%] w-[82%] rounded-full border border-dashed border-[#D4AF37]/60" />
            <span className="sr-only">Signature crest</span>
          </motion.div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#15120F]/92 hidden lg:block"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#15120F] via-transparent to-transparent lg:hidden"
          />
        </motion.div>

        {/* Right door: glides smoothly from right edge on scroll */}
        <motion.div
          style={{ x: rightDoorX, opacity: rightOpacity }}
          className="relative z-10 flex flex-col justify-center px-5 py-16 md:px-10 lg:col-span-5 lg:py-24 lg:pl-12 lg:pr-10 will-change-transform"
        >
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[#D4AF37]" aria-hidden="true" />
            <p className="text-[12px] font-medium tracking-[0.14em] text-[#D4AF37]">
              Signature Creation
            </p>
          </div>

          <h2 className="mt-3 font-serif text-[clamp(2.4rem,4.5vw,4rem)] font-medium leading-[1.04] text-[#F6F0E5] text-balance">
            Nizam’s Special Mutton Dum Handi
          </h2>

          <p className="mt-5 text-[15px] md:text-[16px] leading-relaxed text-[#C4B9A6] max-w-md">
            Tender bone-in mutton, steeped overnight in hand-ground whole spices and
            sealed beneath saffron-laced basmati until the aroma breaks at your table.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 border-y border-[#D4AF37]/20 py-4 text-[13px] text-[#E3D9C7]">
            <span>24-Hour Marinated</span>
            <span aria-hidden="true" className="text-[#D4AF37]">
              ·
            </span>
            <span>Kashmiri Saffron</span>
            <span aria-hidden="true" className="text-[#D4AF37]">
              ·
            </span>
            <span>Sealed Copper Dum</span>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-6">
            <div className="float-gentle">
              <span className="block text-[12px] text-[#C4B9A6]">Single Handi</span>
              <span className="font-serif text-3xl font-medium text-[#F6F0E5] tabular-nums">
                {formatPrice(21.9)}
              </span>
            </div>

            <motion.button
              type="button"
              whileHover={{ y: -2, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={onOrderSignature}
              className="gold-shimmer inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#D4AF37] px-7 py-3 text-[14px] font-semibold tracking-[0.02em] text-[#0B0A09] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#E8CA68] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6F0E5]"
            >
              <span>Order Signature Handi</span>
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
