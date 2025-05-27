import React from "react";

export type ImageLoaderProps = {
  src: string;
  width?: number;
  quality?: number;
};

export function imageLoader({ src, width, quality }: ImageLoaderProps): string {
  if (!src || src.startsWith("http") || src.startsWith("data:")) {
    return src || "";
  }

  try {
    if (import.meta.env.PROD && typeof src === "string") {
      if (src.includes("/assets/")) {
        return src;
      }

      const fileName = src.split("/").pop();
      if (fileName) {
        return `/assets/${fileName}`;
      }
    }

    return src;
  } catch (error) {
    console.error("Error loading image:", error);
    return "";
  }
}

export interface ImageProps
  extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, "src"> {
  src: string;
  fallbackSrc?: string;
  width?: number;
  height?: number;
  quality?: number;
  priority?: boolean;
}

export function Image({
  src,
  alt,
  fallbackSrc,
  width,
  height,
  quality = 75,
  priority = false,
  className,
  style,
  ...props
}: ImageProps) {
  const [imgSrc, setImgSrc] = React.useState(src);
  const [hasError, setHasError] = React.useState(false);

  const handleError = () => {
    if (!hasError && fallbackSrc) {
      setImgSrc(fallbackSrc);
      setHasError(true);
    }
  };

  const processedSrc = imageLoader({
    src: imgSrc,
    width,
    quality,
  });

  return (
    <img
      src={processedSrc}
      alt={alt}
      width={width}
      height={height}
      onError={handleError}
      loading={priority ? "eager" : "lazy"}
      decoding={priority ? "sync" : "async"}
      style={{ objectFit: "contain" }}
      className={className}
      style={{
        objectFit: "contain",
        ...style,
      }}
      {...props}
    />
  );
}

