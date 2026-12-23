import assert from "node:assert/strict";
import test from "node:test";

function amazonSearchUrl(query, tag = "") {
  const params = new URLSearchParams({ k: query });
  if (tag) params.set("tag", tag);
  return `https://www.amazon.com/s?${params.toString()}`;
}

function sylvaneSearchUrl(query, id = "") {
  const params = new URLSearchParams({ q: query });
  if (id) params.set("ref", id);
  return `https://www.sylvane.com/search?${params.toString()}`;
}

test("empty affiliate IDs produce plain retailer links", () => {
  assert.equal(
    amazonSearchUrl("Winix C610"),
    "https://www.amazon.com/s?k=Winix+C610",
  );
  assert.equal(
    sylvaneSearchUrl("Winix C610"),
    "https://www.sylvane.com/search?q=Winix+C610",
  );
});

test("a non-empty Amazon tag is appended", () => {
  assert.equal(
    amazonSearchUrl("Winix C610", "example-20"),
    "https://www.amazon.com/s?k=Winix+C610&tag=example-20",
  );
});

test("the default FilterTally Amazon tag is appended with a single query string", () => {
  const url = amazonSearchUrl("Winix C610", "filtertally-20");
  assert.equal(url, "https://www.amazon.com/s?k=Winix+C610&tag=filtertally-20");
  assert.equal(url.includes("??"), false);
  assert.equal((url.match(/\?/g) ?? []).length, 1);
});
