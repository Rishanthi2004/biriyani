import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import {
  RESTAURANT_INFO,
  buildWhatsAppOrderUrl,
  formatPrice,
  type MenuItem,
} from '../data/restaurantData';
import { SafeImage } from './SafeImage';

export interface CartEntry {
  item: MenuItem;
  quantity: number;
}

interface CartDrawerProps {
  open: boolean;
  entries: CartEntry[];
  onClose: () => void;
  onAdd: (item: MenuItem) => void;
  onDecrement: (itemId: string) => void;
  onRemove: (itemId: string) => void;
  onClear: () => void;
}

export function CartDrawer({
  open,
  entries,
  onClose,
  onAdd,
  onDecrement,
  onRemove,
  onClear,
}: CartDrawerProps) {
  const [copied, setCopied] = useState(false);

  const subtotal = entries.reduce(
    (sum, entry) => sum + entry.item.price * entry.quantity,
    0
  );
  const remainingForFreeDelivery = Math.max(
    0,
    RESTAURANT_INFO.deliveryThreshold - subtotal
  );
  const progressPercent = Math.min(
    100,
    (subtotal / RESTAURANT_INFO.deliveryThreshold) * 100
  );
  const whatsappUrl = buildWhatsAppOrderUrl(entries, subtotal);

  const handleCopySummary = async () => {
    const summary = [
      `${RESTAURANT_INFO.fullTitle} — Order Summary`,
      ...entries.map(
        ({ item, quantity }) =>
          `${quantity}x ${item.name} (${formatPrice(item.price * quantity)})`
      ),
      `Total: ${formatPrice(subtotal)}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            aria-hidden="true"
            className="fixed inset-0 z-50 bg-[#1C1712]/45 backdrop-blur-sm"
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Order bag"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-[#997115]/20 bg-[#FAF7F2] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#1C1712]/10 bg-[#FFFFFF] px-6 py-5">
              <div>
                <h2 className="font-serif text-[28px] font-medium leading-none text-[#1C1712]">
                  Your Order Bag
                </h2>
                <p className="mt-1 text-[12px] text-[#5E5448] tabular-nums">
                  {entries.reduce((sum, e) => sum + e.quantity, 0)} items selected
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close order bag"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#1C1712]/15 text-[#1C1712] transition-colors hover:border-[#1C1712] hover:bg-[#1C1712] hover:text-[#FAF7F2]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Complimentary delivery progress */}
            {entries.length > 0 && (
              <div className="border-b border-[#1C1712]/10 bg-[#F2ECE2] px-6 py-3.5">
                <p className="text-[12px] text-[#1C1712]">
                  {remainingForFreeDelivery > 0
                    ? `Add ${formatPrice(remainingForFreeDelivery)} more for complimentary delivery`
                    : 'Complimentary handi delivery unlocked'}
                </p>
                <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-[#1C1712]/12">
                  <div
                    className="h-full rounded-full bg-[#997115] transition-all duration-500"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>
            )}

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {entries.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center py-12">
                  <ShoppingBag
                    className="h-10 w-10 text-[#997115]/55 mb-4"
                    strokeWidth={1.25}
                  />
                  <h3 className="font-serif text-2xl text-[#1C1712]">
                    Your bag is currently empty
                  </h3>
                  <p className="mt-2 max-w-xs text-[14px] text-[#5E5448]">
                    Explore our steaming handi biriyanis and charcoal starters to begin your
                    royal feast.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-7 inline-flex min-h-[44px] items-center rounded-full border border-[#1C1712]/25 bg-[#FFFFFF] px-6 py-2 text-[13px] font-medium text-[#1C1712] transition-colors hover:bg-[#1C1712] hover:text-[#FAF7F2]"
                  >
                    Browse Menu
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-[#1C1712]/10">
                  {entries.map(({ item, quantity }) => (
                    <li key={item.id} className="flex gap-4 py-4">
                      <div className="h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-[#EDE5D8]">
                        <SafeImage framing={item.image} className="h-full w-full" />
                      </div>
                      <div className="flex flex-1 flex-col justify-between min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <h3 className="font-serif text-[20px] font-medium leading-tight text-[#1C1712] truncate">
                              {item.name}
                            </h3>
                            <p className="mt-0.5 text-[12px] text-[#5E5448] tabular-nums">
                              {formatPrice(item.price)} each
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemove(item.id)}
                            aria-label={`Remove ${item.name} from bag`}
                            className="p-1.5 text-[#5E5448] transition-colors hover:text-[#997115]"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#1C1712]/15 bg-[#FFFFFF] px-1.5 py-1">
                            <button
                              type="button"
                              onClick={() => onDecrement(item.id)}
                              aria-label={`Decrease ${item.name}`}
                              className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[#1C1712] transition-colors hover:bg-[#1C1712] hover:text-[#FAF7F2]"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="min-w-[1.25rem] text-center text-[13px] font-semibold text-[#1C1712] tabular-nums">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onAdd(item)}
                              aria-label={`Increase ${item.name}`}
                              className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#1C1712] text-[#FAF7F2] transition-colors hover:bg-[#997115]"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <span className="font-serif text-[20px] font-medium text-[#1C1712] tabular-nums">
                            {formatPrice(item.price * quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer totals & WhatsApp CTA */}
            {entries.length > 0 && (
              <div className="border-t border-[#997115]/20 bg-[#FFFFFF] px-6 py-5 space-y-4">
                <div className="space-y-1.5 text-[14px]">
                  <div className="flex items-center justify-between text-[#5E5448]">
                    <span>Delivery</span>
                    <span className="tabular-nums">
                      {remainingForFreeDelivery === 0 ? 'Complimentary' : '$4.90'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between pt-2 text-[#1C1712]">
                    <span className="font-medium">Estimated Total</span>
                    <span className="font-serif text-3xl font-medium tabular-nums">
                      {formatPrice(
                        subtotal + (remainingForFreeDelivery === 0 ? 0 : 4.9)
                      )}
                    </span>
                  </div>
                </div>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gold-shimmer inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#1C1712] px-6 py-3 text-[14px] font-semibold tracking-[0.02em] text-[#FAF7F2] transition-colors hover:bg-[#997115] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#997115]"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={2} />
                  <span>Order via WhatsApp</span>
                </a>

                <div className="flex items-center justify-between gap-4 pt-1">
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center gap-1.5 text-[12px] text-[#5E5448] transition-colors hover:text-[#1C1712]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#997115]" />
                        <span>Summary copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy summary</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={onClear}
                    className="text-[12px] text-[#5E5448] transition-colors hover:text-[#997115]"
                  >
                    Clear bag
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
