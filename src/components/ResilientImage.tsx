import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
}

export function ResilientImage({ src, alt, fallbackTitle, className = '' }: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#FDF0F3] via-[#F8E2E7] to-[#ECD0D7] p-6 text-center text-[#675057] ${className}`}
      >
        <ImageOff className="mb-3 h-7 w-7 text-[#9E4E60]" aria-hidden="true" />
        <span className="font-editorial text-lg font-semibold text-[#2B1B20]">{fallbackTitle}</span>
        <span className="mt-1 text-xs text-[#675057]">Dokumentasi Visual Editorial</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
