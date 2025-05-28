import React, { useState } from "react";
import { getImageUrl } from "@/utils/imageLoader";

interface OptimizedImageProps
  extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  fallbackSrc?: string;
  className?: string;
}

export function OptimizedImage({
  src,
  alt,
  fallbackSrc,
  className = "",
  ...props
}: OptimizedImageProps) {
  const [imgSrc, setImgSrc] = useState(src);
  const [hasError, setHasError] = useState(false);

  const handleError = () => {
    if (!hasError && fallbackSrc) {
      setImgSrc(fallbackSrc);
      setHasError(true);
    }
  };

  // Process the source to ensure it's properly loaded
  const processedSrc = src.startsWith("http") ? src : getImageUrl(imgSrc);

  return (
    <img
      src={processedSrc}
      alt={alt}
      onError={handleError}
      className={className}
      loading="lazy"
      {...props}
    />
  );
}

