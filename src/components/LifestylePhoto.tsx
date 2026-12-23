/* eslint-disable @next/next/no-img-element */
import type { LifestylePhoto as LifestylePhotoData } from "@/lib/photos";

export function LifestylePhoto({
  photo,
  priority = false,
  className = "",
}: {
  photo: LifestylePhotoData;
  priority?: boolean;
  className?: string;
}) {
  return (
    <img
      src={photo.src}
      alt={photo.alt}
      width={1400}
      height={933}
      decoding="async"
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      className={`h-full w-full object-cover ${className}`.trim()}
    />
  );
}
