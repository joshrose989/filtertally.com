import {
  amazonAffiliateEnabled,
  amazonSearchUrl,
  sylvaneSearchUrl,
  SYLVANE_AFFILIATE_ID,
} from "@/lib/affiliate";

export function RetailerButtons({ query }: { query: string }) {
  const amazonRel = amazonAffiliateEnabled()
    ? "nofollow sponsored noopener noreferrer"
    : "noopener noreferrer";
  const sylvaneRel = SYLVANE_AFFILIATE_ID
    ? "nofollow sponsored noopener noreferrer"
    : "noopener noreferrer";

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        <a
          className="btn btn-primary text-sm"
          href={amazonSearchUrl(query)}
          target="_blank"
          rel={amazonRel}
        >
          Check Price on Amazon
        </a>
        <a
          className="btn btn-secondary text-sm"
          href={sylvaneSearchUrl(query)}
          target="_blank"
          rel={sylvaneRel}
        >
          Check Price on Sylvane
        </a>
      </div>
      {amazonAffiliateEnabled() ? (
        <p className="mt-2 text-xs leading-5 text-muted">
          As an Amazon Associate I earn from qualifying purchases.
        </p>
      ) : null}
    </div>
  );
}
