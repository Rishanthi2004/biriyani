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
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F2ECE2] via-[#FAF7F2] to-[#EDE5D8] text-[#5E5448] p-6 text-center ${className}`}
        role="img"
        aria-label={framing.alt}
      >
        <UtensilsCrossed className="w-7 h-7 text-[#997115]/70 mb-2" strokeWidth={1.5} />
        <span className="font-serif text-base text-[#1C1712]">{framing.alt}</span>
      </div>
    );
  }

  const baseScale = framing.baseScale ?? 1;

  return (
    <div className={`relative overflow-hidden bg-[#EDE5D8] ${className}`}>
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
