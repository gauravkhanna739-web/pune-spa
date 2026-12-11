import {useState} from 'react';

interface SpaImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
  fallbackSubtitle?: string;
}

export function SpaImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackSubtitle,
}: SpaImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#161513] text-[#F4EFE6] p-6 text-center border border-[#2B261D] ${className}`}
      >
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="text-[#D4AF37] mb-3 opacity-90"
        >
          <path
            d="M18 4C18 11 12 16 6 18C12 20 18 25 18 32C18 25 24 20 30 18C24 16 18 11 18 4Z"
            stroke="currentColor"
            strokeWidth="1.25"
          />
          <circle cx="18" cy="18" r="2.2" fill="currentColor" />
        </svg>
        <p className="font-display text-xl font-medium text-[#F4EFE6]">{fallbackTitle}</p>
        {fallbackSubtitle && (
          <p className="text-xs text-[#B6AD9C] mt-1 max-w-xs">{fallbackSubtitle}</p>
        )}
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
