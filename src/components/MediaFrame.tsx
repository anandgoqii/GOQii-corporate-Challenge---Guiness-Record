import {useState} from 'react';
import {Globe2} from 'lucide-react';

interface MediaFrameProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function MediaFrame({
  src,
  alt,
  className = '',
  imgClassName = 'w-full h-full object-cover',
  fallbackTitle,
  loading = 'lazy',
}: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-[#0E1629] via-[#090F1E] to-[#1A1320] text-slate-300 p-6 ${className}`}
        role="img"
        aria-label={alt}
      >
        <Globe2 className="w-8 h-8 text-[#FF551A]/80 mb-3" aria-hidden="true" />
        <span className="text-xs tracking-wider uppercase text-slate-400 text-center">
          {fallbackTitle ?? alt}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#0B1222] ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={imgClassName}
      />
    </div>
  );
}
