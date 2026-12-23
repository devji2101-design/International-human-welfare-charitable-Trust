import {useState} from 'react';
import {ImageOff} from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function ResilientImage({src, alt, className = '', fallbackLabel}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#EFECE6] via-[#E5E3DD] to-[#D8E2DA] px-6 text-center text-[#3D463E] ${className}`}
      >
        <ImageOff className="h-7 w-7 opacity-60" aria-hidden="true" />
        <p className="max-w-xs text-sm font-medium">{fallbackLabel || alt}</p>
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
