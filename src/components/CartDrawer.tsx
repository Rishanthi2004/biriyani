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
            className="fixed inset-0 z-50 bg-[#0B0A09]/75 backdrop-blur-sm"
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Order bag"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-[#D4AF37]/20 bg-[#15120F] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#F6F0E5]/10 px-6 py-5">
              <div>
                <h2 className="font-serif text-[28px] font-medium leading-none text-[#F6F0E5]">
                  Your Order Bag
                </h2>
                <p className="mt-1 text-[12px] text-[#C4B9A6] tabular-nums">
                  {entries.reduce((sum, e) => sum + e.quantity, 0)} items selected
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close order bag"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F6F0E5]/15 text-[#F6F0E5] transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Complimentary delivery progress */}
            {entries.length > 0 && (
              <div className="border-b border-[#F6F0E5]/10 bg-[#0B0A09]/40 px-6 py-3.5">
                <p className="text-[12px] text-[#E3D9C7]">
                  {remainingForFreeDelivery > 0
                    ? `Add ${formatPrice(remainingForFreeDelivery)} more for complimentary delivery`
                    : 'Complimentary handi delivery unlocked'}
                </p>
                <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-[#F6F0E5]/10">
                  <div
                    className="h-full rounded-full bg-[#D4AF37] transition-all duration-500"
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
                    className="h-10 w-10 text-[#D4AF37]/45 mb-4"
                    strokeWidth={1.25}
                  />
                  <h3 className="font-serif text-2xl text-[#F6F0E5]">
                    Your bag is currently empty
                  </h3>
                  <p className="mt-2 max-w-xs text-[14px] text-[#C4B9A6]">
                    Explore our steaming handi biryanis and charcoal starters to begin your
                    royal feast.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-7 inline-flex min-h-[44px] items-center rounded-full border border-[#D4AF37]/50 px-6 py-2 text-[13px] font-medium text-[#D4AF37] transition-colors hover:bg-[#D4AF37] hover:text-[#0B0A09]"
                  >
                    Browse Menu
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-[#F6F0E5]/10">
                  {entries.map(({ item, quantity }) => (
                    <li key={item.id} className="flex gap-4 py-4">
                      <div className="h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-[#0B0A09]">
                        <SafeImage framing={item.image} className="h-full w-full" />
                      </div>
                      <div className="flex flex-1 flex-col justify-between min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <h3 className="font-serif text-[20px] font-medium leading-tight text-[#F6F0E5] truncate">
                              {item.name}
                            </h3>
                            <p className="mt-0.5 text-[12px] text-[#C4B9A6] tabular-nums">
                              {formatPrice(item.price)} each
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemove(item.id)}
                            aria-label={`Remove ${item.name} from bag`}
                            className="p-1.5 text-[#C4B9A6] transition-colors hover:text-[#E8CA68]"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#F6F0E5]/15 bg-[#0B0A09]/50 px-1.5 py-1">
                            <button
                              type="button"
                              onClick={() => onDecrement(item.id)}
                              aria-label={`Decrease ${item.name}`}
                              className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[#F6F0E5] transition-colors hover:bg-[#D4AF37] hover:text-[#0B0A09]"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="min-w-[1.25rem] text-center text-[13px] font-semibold text-[#F6F0E5] tabular-nums">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onAdd(item)}
                              aria-label={`Increase ${item.name}`}
                              className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[#F6F0E5] transition-colors hover:bg-[#D4AF37] hover:text-[#0B0A09]"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <span className="font-serif text-[20px] font-medium text-[#F6F0E5] tabular-nums">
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
              <div className="border-t border-[#D4AF37]/20 bg-[#0B0A09]/65 px-6 py-5 space-y-4">
                <div className="space-y-1.5 text-[14px]">
                  <div className="flex items-center justify-between text-[#C4B9A6]">
                    <span>Delivery</span>
                    <span className="tabular-nums">
                      {remainingForFreeDelivery === 0 ? 'Complimentary' : '$4.90'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between pt-2 text-[#F6F0E5]">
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
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#D4AF37] px-6 py-3 text-[14px] font-semibold tracking-[0.02em] text-[#0B0A09] transition-colors hover:bg-[#E8CA68] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6F0E5]"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={2} />
                  <span>Order via WhatsApp</span>
                </a>

                <div className="flex items-center justify-between gap-4 pt-1">
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center gap-1.5 text-[12px] text-[#C4B9A6] transition-colors hover:text-[#F6F0E5]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#D4AF37]" />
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
                    className="text-[12px] text-[#C4B9A6] transition-colors hover:text-[#E8CA68]"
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
