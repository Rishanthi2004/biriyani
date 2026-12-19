import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Clock, ExternalLink, Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ['start end', 'end end'],
  });

  // Rising curtain unfold + 3D perspective turn-in for map card
  const containerY = useTransform(scrollYProgress, [0, 1], [54, 0]);
  const containerScale = useTransform(scrollYProgress, [0, 1], [0.95, 1]);
  const mapRotateY = useTransform(scrollYProgress, [0, 0.9], [-20, 0]);

  return (
    <footer
      id="contact"
      ref={footerRef}
      className="relative w-full overflow-hidden border-t border-[#997115]/20 bg-[#EDE5D8] pt-20 pb-12 px-5 md:px-10"
    >
      <motion.div
        style={{ y: containerY, scale: containerScale }}
        className="mx-auto max-w-7xl will-change-transform"
      >
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10 pb-16 border-b border-[#1C1712]/12">
          {/* Brand & Socials */}
          <div className="lg:col-span-4 space-y-5">
            <a
              href="#top"
              className="inline-block font-serif text-4xl font-semibold tracking-[0.06em] text-[#1C1712] transition-colors hover:text-[#997115]"
            >
              {RESTAURANT_INFO.brand}
            </a>
            <p className="max-w-xs text-[14px] leading-relaxed text-[#5E5448]">
              Authentic slow-cooked dum biriyani prepared in hammered copper handis with
              aged basmati and whole hand-roasted spices.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <motion.a
                whileHover={{ y: -3, scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                href={RESTAURANT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Zafraan on Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#1C1712]/20 bg-[#FFFFFF]/80 text-[#1C1712] transition-colors hover:border-[#1C1712] hover:bg-[#1C1712] hover:text-[#FAF7F2]"
              >
                <Instagram className="h-4 w-4" strokeWidth={1.75} />
              </motion.a>
              <motion.a
                whileHover={{ y: -3, scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                href={`https://wa.me/${RESTAURANT_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Message Zafraan on WhatsApp"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#1C1712]/20 bg-[#FFFFFF]/80 text-[#1C1712] transition-colors hover:border-[#1C1712] hover:bg-[#1C1712] hover:text-[#FAF7F2]"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
              </motion.a>
              <motion.a
                whileHover={{ y: -3, scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                href={`mailto:${RESTAURANT_INFO.email}`}
                aria-label="Email Zafraan"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#1C1712]/20 bg-[#FFFFFF]/80 text-[#1C1712] transition-colors hover:border-[#1C1712] hover:bg-[#1C1712] hover:text-[#FAF7F2]"
              >
                <Mail className="h-4 w-4" strokeWidth={1.75} />
              </motion.a>
            </div>
          </div>

          {/* Contact & Hours */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <h3 className="font-serif text-xl font-medium text-[#1C1712]">
                Contact & Reservations
              </h3>
              <ul className="mt-4 space-y-3 text-[14px] text-[#5E5448]">
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#997115]" strokeWidth={1.75} />
                  <a
                    href={`tel:${RESTAURANT_INFO.phoneDisplay.replace(/[^+\d]/g, '')}`}
                    className="tabular-nums transition-colors hover:text-[#1C1712]"
                  >
                    {RESTAURANT_INFO.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#997115]" strokeWidth={1.75} />
                  <a
                    href={`mailto:${RESTAURANT_INFO.email}`}
                    className="transition-colors hover:text-[#1C1712]"
                  >
                    {RESTAURANT_INFO.email}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#997115]" strokeWidth={1.75} />
                  <span>{RESTAURANT_INFO.address}</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-serif text-xl font-medium text-[#1C1712]">
                Opening Hours
              </h3>
              <div className="mt-3 space-y-1.5 text-[14px] text-[#5E5448] tabular-nums">
                <p className="flex items-center gap-3">
                  <Clock className="h-4 w-4 shrink-0 text-[#997115]" strokeWidth={1.75} />
                  <span>{RESTAURANT_INFO.hoursPrimary}</span>
                </p>
                <p className="pl-7">{RESTAURANT_INFO.hoursWeekend}</p>
              </div>
            </div>
          </div>

          {/* 3D perspective turn-in Google Maps location card */}
          <div className="lg:col-span-4" style={{ perspective: 900 }}>
            <h3 className="font-serif text-xl font-medium text-[#1C1712] mb-4">
              Find Us
            </h3>
            <motion.div
              style={{ rotateY: mapRotateY }}
              className="group relative flex h-56 flex-col justify-between overflow-hidden rounded-xl border border-[#997115]/25 bg-[#FAF7F2] p-5 shadow-sm transition-colors hover:border-[#997115]/55 will-change-transform"
            >
              {/* Subtle architectural street grid lines */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-30 transition-transform duration-700 group-hover:scale-105"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(153,113,21,0.32) 1px, transparent 1px), linear-gradient(to bottom, rgba(153,113,21,0.32) 1px, transparent 1px)',
                  backgroundSize: '36px 36px',
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_60%_45%,rgba(197,155,39,0.18),transparent_60%)]"
              />

              <div className="relative z-10 flex items-center justify-between">
                <span className="text-[12px] font-medium tracking-[0.06em] text-[#997115]">
                  Culinary Quarter
                </span>
                <span className="relative inline-flex h-9 w-9 items-center justify-center">
                  <span
                    aria-hidden="true"
                    className="map-beacon absolute inset-0 rounded-full border border-[#997115]"
                  />
                  <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#1C1712] text-[#E4C361] shadow-md">
                    <MapPin className="h-4 w-4" strokeWidth={2.2} />
                  </span>
                </span>
              </div>

              <div className="relative z-10">
                <p className="font-serif text-lg text-[#1C1712]">
                  418 Crown Heritage Avenue
                </p>
                <p className="text-[12px] text-[#5E5448]">
                  Google Maps Location · Complimentary Valet
                </p>
                <a
                  href={RESTAURANT_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#997115] transition-colors hover:text-[#1C1712]"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-8 text-[12px] text-[#5E5448] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {RESTAURANT_INFO.fullTitle}. All rights reserved.</p>
          <p>Crafted fresh daily in sealed copper handis</p>
        </div>
      </motion.div>
    </footer>
  );
}
