import { LifestylePhoto } from "@/components/LifestylePhoto";
import { coverForSlug } from "@/lib/photos";

export function GuideCover({
  slug,
  priority = false,
}: {
  slug: string;
  priority?: boolean;
}) {
  return (
    <figure className="guide-cover">
      <LifestylePhoto photo={coverForSlug(slug)} priority={priority} />
    </figure>
  );
}
