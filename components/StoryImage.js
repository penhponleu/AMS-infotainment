"use client";

import { useEffect, useState, useRef } from "react";

const FALLBACK_IMAGE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 960 640'%3E%3Crect width='960' height='640' fill='%23eceff5'/%3E%3Cpath d='M0 470l190-156 147 122 120-92 161 126 123-98 219 178V640H0z' fill='%23d6dce8'/%3E%3Ccircle cx='744' cy='164' r='64' fill='%23d6dce8'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%23636b7d' font-family='Georgia, serif' font-size='38'%3ENews Image%3C/text%3E%3C/svg%3E";

export default function StoryImage({ alt, className, fallbackSrc, src, ...props }) {
  const resolvedFallback = fallbackSrc || FALLBACK_IMAGE;
  const [imageSrc, setImageSrc] = useState(src || resolvedFallback);
  const imgRef = useRef(null);

  useEffect(() => {
    setImageSrc(src || resolvedFallback);
  }, [resolvedFallback, src]);

  useEffect(() => {
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth === 0) {
      setImageSrc(resolvedFallback);
    }
  }, [imageSrc, resolvedFallback]);

  function handleDragStart(event) {
    event.preventDefault();
  }

  return (
    <img
      ref={imgRef}
      className={className}
      src={imageSrc}
      alt={alt}
      loading="lazy"
      decoding="async"
      draggable={false}
      onDragStart={handleDragStart}
      onError={() => setImageSrc(resolvedFallback)}
      {...props}
    />
  );
}
