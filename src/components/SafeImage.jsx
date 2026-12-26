import { useState } from 'react';
import { ImageOff } from 'lucide-react';

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  loading = 'lazy',
}) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#E8EAEB] text-[#55575B] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <ImageOff
          className="w-7 h-7 mb-2 stroke-[1.5] text-[#6C7076]"
          aria-hidden="true"
        />
        <span className="text-xs font-medium leading-relaxed">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
