import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  formatPrice,
  type MenuCategory,
  type MenuItem,
} from '../data/restaurantData';
import { SafeImage } from './SafeImage';
import { AmbientGlow, SteamOverlay } from './AtmosphereEffects';

interface MenuSectionProps {
  quantities: Record<string, number>;
  onAdd: (item: MenuItem) => void;
  onDecrement: (itemId: string) => void;
}

export function MenuSection({ quantities, onAdd, onDecrement }: MenuSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory>('All');

  const filteredItems =
    selectedCategory === 'All'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <section
      id="menu"
      className="relative w-full overflow-hidden bg-[#FAF7F2] py-20 md:py-28 px-5 md:px-10"
    >
      {/* Subtle sunlit golden warmth behind the grid */}
      <AmbientGlow className="right-[-10%] top-[10%] h-[460px] w-[460px] opacity-60" />
      <AmbientGlow className="left-[-12%] bottom-[8%] h-[420px] w-[420px] opacity-60" />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Section Heading with horizontal curtain wipe */}
        <motion.div
          initial={{ opacity: 0, clipPath: 'inset(0 100% 0 0)' }}
          whileInView={{ opacity: 1, clipPath: 'inset(0 0% 0 0)' }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between border-b border-[#1C1712]/12 pb-8"
        >
          <div className="max-w-xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#997115]" aria-hidden="true" />
              <p className="text-[12px] font-medium tracking-[0.14em] text-[#997115]">
                Curated Kitchen Selection
              </p>
            </div>
            <h2 className="mt-2.5 font-serif text-[clamp(2.2rem,4vw,3.5rem)] font-medium leading-[1.08] text-[#1C1712] text-balance">
              The Royal Menu
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Menu category filter"
            className="flex flex-wrap items-center gap-1.5 rounded-full bg-[#F2ECE2] p-1.5 border border-[#1C1712]/10"
          >
            {MENU_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative min-h-[38px] rounded-full px-5 py-1.5 text-[13px] font-medium tracking-[0.02em] whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#997115] ${
                    isActive ? 'text-[#FAF7F2]' : 'text-[#5E5448] hover:text-[#1C1712]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeMenuTab"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#1C1712]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Responsive Menu Grid with 3D perspective tilt-up and alternating column directions */}
        <motion.div
          layout
          style={{ perspective: 1100 }}
          className="mt-12 grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => {
              const qty = quantities[item.id] ?? 0;
              const col = idx % 3;
              const initialX = col === 0 ? -36 : col === 2 ? 36 : 0;
              const initialRotateY = col === 0 ? 12 : col === 2 ? -12 : 0;

              return (
                <motion.article
                  key={item.id}
                  layout
                  initial={{
                    opacity: 0,
                    x: initialX,
                    y: col === 1 ? 42 : 20,
                    rotateX: 16,
                    rotateY: initialRotateY,
                    scale: 0.94,
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                    y: 0,
                    rotateX: 0,
                    rotateY: 0,
                    scale: 1,
                  }}
                  viewport={{ once: true, amount: 0.14 }}
                  exit={{ opacity: 0, scale: 0.92, y: 14 }}
                  transition={{
                    duration: 0.65,
                    delay: col * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  whileHover={{ y: -7 }}
                  className="group flex flex-col transition-shadow duration-300 will-change-transform"
                >
                  {/* Large realistic food photo with sheen sweep on hover */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#EDE5D8] ring-1 ring-[#1C1712]/8 shadow-[0_12px_30px_-20px_rgba(28,23,18,0.28)] transition-all duration-500 group-hover:ring-[#997115]/45 group-hover:shadow-[0_22px_40px_-18px_rgba(28,23,18,0.34)]">
                    <SafeImage
                      framing={item.image}
                      className="h-full w-full"
                      imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.08]"
                    />
                    {item.isHotBiryani && (
                      <SteamOverlay intensity="subtle" className="opacity-45" />
                    )}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1C1712]/35 via-transparent to-transparent opacity-50 transition-opacity duration-300 group-hover:opacity-20"
                    />
                    {/* Soft diagonal light sheen sweeping on card hover */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/18 to-transparent skew-x-[-18deg] transition-transform duration-700 ease-out group-hover:translate-x-[140%]"
                    />
                  </div>

                  {/* Clean unboxed editorial metadata */}
                  <div className="flex flex-1 flex-col pt-5">
                    <div className="flex items-center justify-between gap-2 text-[12px] tracking-[0.04em] text-[#5E5448]">
                      <span>
                        {item.category}
                        <span className="mx-1.5" aria-hidden="true">
                          ·
                        </span>
                        {item.serveNote}
                      </span>
                      {item.isSignature && (
                        <span className="font-semibold text-[#997115]">Signature</span>
                      )}
                    </div>

                    <h3 className="mt-1.5 font-serif text-[26px] font-medium leading-tight text-[#1C1712] transition-colors duration-200 group-hover:text-[#997115]">
                      {item.name}
                    </h3>

                    <p className="mt-1.5 text-[14px] leading-relaxed text-[#5E5448]">
                      {item.description}
                    </p>

                    <div className="relative mt-auto flex items-center justify-between gap-4 border-t border-[#1C1712]/10 pt-4 mt-5">
                      <span
                        aria-hidden="true"
                        className="absolute top-[-1px] left-0 h-px w-0 bg-[#997115] transition-all duration-500 ease-out group-hover:w-full"
                      />

                      <span className="font-serif text-[24px] font-medium text-[#1C1712] tabular-nums">
                        {formatPrice(item.price)}
                      </span>

                      {qty > 0 ? (
                        <motion.div
                          initial={{ scale: 0.9, opacity: 0.7 }}
                          animate={{ scale: 1, opacity: 1 }}
                          className="inline-flex min-h-[40px] items-center gap-3 rounded-full border border-[#1C1712]/25 bg-[#FFFFFF] px-2 py-1 shadow-sm"
                        >
                          <motion.button
                            type="button"
                            whileTap={{ scale: 0.85 }}
                            onClick={() => onDecrement(item.id)}
                            aria-label={`Decrease quantity of ${item.name}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#1C1712] transition-colors hover:bg-[#1C1712] hover:text-[#FAF7F2]"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </motion.button>
                          <motion.span
                            key={qty}
                            initial={{ scale: 1.35, color: '#997115' }}
                            animate={{ scale: 1, color: '#1C1712' }}
                            transition={{ duration: 0.22 }}
                            className="min-w-[1.25rem] text-center text-[14px] font-semibold tabular-nums"
                          >
                            {qty}
                          </motion.span>
                          <motion.button
                            type="button"
                            whileTap={{ scale: 0.85 }}
                            onClick={() => onAdd(item)}
                            aria-label={`Increase quantity of ${item.name}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#1C1712] text-[#FAF7F2] transition-colors hover:bg-[#997115]"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </motion.button>
                        </motion.div>
                      ) : (
                        <motion.button
                          type="button"
                          whileHover={{ scale: 1.04 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => onAdd(item)}
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#1C1712]/25 bg-[#FFFFFF] px-5 py-2 text-[13px] font-medium text-[#1C1712] whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-[#1C1712] hover:bg-[#1C1712] hover:text-[#FAF7F2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#997115]"
                        >
                          <Plus className="h-3.5 w-3.5" strokeWidth={2} />
                          <span>Add to Cart</span>
                        </motion.button>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
