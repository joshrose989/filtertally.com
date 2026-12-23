function readAffiliateId(...keys: string[]): string {
  for (const key of keys) {
    const value = process.env[key];
    if (typeof value === "string" && value.trim()) {
      return value.trim();
    }
  }
  return "";
}

/**
 * Amazon Associates tracking ID. Env vars override this default at build time.
 * NEXT_PUBLIC_ aliases exist so client-rendered buttons can read the same values.
 */
const DEFAULT_AMAZON_AFFILIATE_TAG = "filtertally-20";

export const AMAZON_AFFILIATE_TAG =
  readAffiliateId(
    "NEXT_PUBLIC_AMAZON_AFFILIATE_TAG",
    "AMAZON_AFFILIATE_TAG",
  ) || DEFAULT_AMAZON_AFFILIATE_TAG;

/** Leave empty until a Sylvane affiliate ID is available. */
export const SYLVANE_AFFILIATE_ID = readAffiliateId(
  "NEXT_PUBLIC_SYLVANE_AFFILIATE_ID",
  "SYLVANE_AFFILIATE_ID",
);

export function amazonAffiliateEnabled(): boolean {
  return AMAZON_AFFILIATE_TAG.length > 0;
}

export function amazonSearchUrl(query: string): string {
  const params = new URLSearchParams({ k: query });
  if (AMAZON_AFFILIATE_TAG) {
    params.set("tag", AMAZON_AFFILIATE_TAG);
  }
  return `https://www.amazon.com/s?${params.toString()}`;
}

export function sylvaneSearchUrl(query: string): string {
  const params = new URLSearchParams({ q: query });
  if (SYLVANE_AFFILIATE_ID) {
    params.set("ref", SYLVANE_AFFILIATE_ID);
  }
  return `https://www.sylvane.com/search?${params.toString()}`;
}
