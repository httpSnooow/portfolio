import { useState } from 'react';
import { cn } from '@/lib/utils';

export interface AvatarProps {
  src: string;
  alt: string;
  fallback: string;
  className?: string;
  imgClassName?: string;
}

export function Avatar({
  src,
  alt,
  fallback,
  className,
  imgClassName,
}: AvatarProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const showImage = Boolean(src) && failedSrc !== src;

  return (
    <span
      className={cn(
        'relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-border bg-surface text-foreground',
        className
      )}
    >
      {showImage ? (
        <img
          src={src}
          alt={alt}
          className={cn('size-full object-cover', imgClassName)}
          onError={() => setFailedSrc(src)}
        />
      ) : (
        <span
          aria-label={alt}
          className="font-mono text-lg font-bold tracking-tight text-foreground"
        >
          {fallback}
        </span>
      )}
    </span>
  );
}
