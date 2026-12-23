import type { NextConfig } from "next";

const amazonTag =
  process.env.AMAZON_AFFILIATE_TAG ??
  process.env.NEXT_PUBLIC_AMAZON_AFFILIATE_TAG ??
  "filtertally-20";
const sylvaneId =
  process.env.SYLVANE_AFFILIATE_ID ??
  process.env.NEXT_PUBLIC_SYLVANE_AFFILIATE_ID ??
  "";

const nextConfig: NextConfig = {
  output: "export",
  env: {
    NEXT_PUBLIC_AMAZON_AFFILIATE_TAG: amazonTag,
    NEXT_PUBLIC_SYLVANE_AFFILIATE_ID: sylvaneId,
  },
};

export default nextConfig;
