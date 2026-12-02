import { useEffect, useState } from "react";
import { Image as ImageIcon } from "lucide-react";

interface MediaSlotProps {
  src?: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  width?: number;
  height?: number;
  srcSet?: string;
  sizes?: string;
  emptyLabel?: string;
}

export function MediaSlot({
  src,
  alt,
  className = "",
  imgClassName = "",
  width = 800,
  height = 600,
  srcSet,
  sizes,
  emptyLabel,
}: MediaSlotProps) {
  const [failed, setFailed] = useState(false);
  const cleanSrc = src?.trim() ?? "";

  useEffect(() => {
    setFailed(false);
  }, [cleanSrc]);

  const resolvedSizes =
    sizes ??
    (srcSet || cleanSrc.startsWith("/images/")
      ? "(max-width: 767px) 100vw, 50vw"
      : undefined);

  const showImage = Boolean(cleanSrc) && !failed;

  return (
    <div
      className={`relative overflow-hidden flex items-center justify-center ${className}`}
    >
      {showImage ? (
        <img
          src={cleanSrc}
          srcSet={srcSet}
          sizes={resolvedSizes}
          alt={alt}
          width={width}
          height={height}
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`absolute inset-0 w-full h-full object-cover rounded-[inherit] ${imgClassName}`}
        />
      ) : (
        <div
          aria-hidden="true"
          className="flex flex-col items-center justify-center gap-2 px-4 text-center select-none"
        >
          <span className="w-10 h-10 rounded-full border border-[var(--color-primary)]/40 bg-[var(--color-white)]/55 flex items-center justify-center">
            <ImageIcon
              strokeWidth={1.35}
              className="w-4 h-4 text-[var(--color-primary-active)]"
            />
          </span>
          {emptyLabel && (
            <span className="text-[12px] text-[var(--color-text-muted)]">
              {emptyLabel}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
