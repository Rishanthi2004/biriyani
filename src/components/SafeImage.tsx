import { useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';
import type { ImageFraming } from '../data/restaurantData';

interface SafeImageProps {
  framing: ImageFraming;
  className?: string;
  imgClassName?: string;
  loading?: 'eager' | 'lazy';
}

export function SafeImage({
  framing,
  className = '',
  imgClassName = '',
  loading = 'lazy',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#1C1814] via-[#15120F] to-[#0B0A09] text-[#C4B9A6] p-6 text-center ${className}`}
        role="img"
        aria-label={framing.alt}
      >
        <UtensilsCrossed className="w-7 h-7 text-[#D4AF37]/60 mb-2" strokeWidth={1.5} />
        <span className="font-serif text-base text-[#F6F0E5]/90">{framing.alt}</span>
      </div>
    );
  }

  const baseScale = framing.baseScale ?? 1;

  return (
    <div className={`relative overflow-hidden bg-[#15120F] ${className}`}>
      <div
        className="w-full h-full transition-transform duration-700 ease-out"
        style={{
          transform: `scale(${baseScale})`,
          transformOrigin: framing.transformOrigin ?? '50% 50%',
        }}
      >
        <img
          src={framing.src}
          alt={framing.alt}
          loading={loading}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          style={{
            objectPosition: framing.objectPosition ?? '50% 50%',
          }}
          className={`w-full h-full object-cover ${imgClassName}`}
        />
      </div>
    </div>
  );
}
