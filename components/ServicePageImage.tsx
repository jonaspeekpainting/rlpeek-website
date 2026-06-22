"use client";

import { useState } from "react";
import Image from "next/image";

const FALLBACK_SRC = "/images/hero.jpg";

export function ServicePageImage({
  src,
  alt,
  className = "object-cover",
  sizes,
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
}) {
  const [useFallback, setUseFallback] = useState(false);
  const imageSrc = useFallback ? FALLBACK_SRC : src;

  return (
    <Image
      src={imageSrc}
      alt={alt}
      fill
      className={className}
      sizes={sizes ?? "(max-width: 768px) 100vw, 672px"}
      onError={() => setUseFallback(true)}
    />
  );
}
