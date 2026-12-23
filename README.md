# FilterTally

FilterTally — Air Purifier Room Sizing & 5-Year True Cost Calculator.

Site URL: https://filtertally.com

The app is fully client-side. Room sizing uses the standard formula:

`Required smoke CADR = (room volume in cu ft × target ACH) / 60`

Model CADR, certified room size, and annual kWh come from the EPA [ENERGY STAR Certified Room Air Cleaners V3.0](https://data.energystar.gov/Active-Specifications/ENERGY-STAR-Certified-Room-Air-Cleaners-V3-0/gaa3-swy6) dataset. Street prices, replacement-filter prices, and filter intervals are estimates and are labeled that way in the UI.

## Develop

```bash
npm install
npm run dev
```

## Test and build

```bash
npm test
npm run build
```

## Affiliate IDs

Amazon search links use the default Associates tag `filtertally-20`. Override it at build time with either:

- `AMAZON_AFFILIATE_TAG` or `NEXT_PUBLIC_AMAZON_AFFILIATE_TAG`

Sylvane stays untagged until an ID is set:

- `SYLVANE_AFFILIATE_ID` or `NEXT_PUBLIC_SYLVANE_AFFILIATE_ID`

When the Amazon tag is non-empty, Amazon links include `tag=` and the footer shows the Amazon Associates disclosure. Empty Sylvane values append no query parameters.
