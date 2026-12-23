import assert from "node:assert/strict";
import test from "node:test";

const ENERGY_STAR_ACTIVE_HOURS_PER_DAY = 16;

function requiredSmokeCadr(volumeCuFt, ach) {
  return (volumeCuFt * ach) / 60;
}

function filterReplacementsInFiveYears(intervalMonths) {
  return Math.max(0, Math.ceil(60 / intervalMonths) - 1);
}

test("16 x 12 x 8 room at 4.8 ACH needs 122.88 CFM", () => {
  const volume = 16 * 12 * 8;
  assert.equal(volume, 1536);
  assert.ok(Math.abs(requiredSmokeCadr(volume, 4.8) - 122.88) < 1e-9);
});

test("ENERGY STAR room size rule of thumb matches 4.8 ACH at 8 ft", () => {
  const smokeCadr = 200;
  const roomSqFt = smokeCadr * 1.55;
  const volume = roomSqFt * 8;
  const ach = (smokeCadr * 60) / volume;
  assert.ok(Math.abs(ach - 4.8387) < 0.01);
});

test("ENERGY STAR kWh scales from the 16 hour duty cycle", () => {
  const annual = 160;
  assert.equal(annual * (24 / ENERGY_STAR_ACTIVE_HOURS_PER_DAY), 240);
  assert.equal(annual * (8 / ENERGY_STAR_ACTIVE_HOURS_PER_DAY), 80);
});

test("starter filter is excluded from 5-year replacements", () => {
  assert.equal(filterReplacementsInFiveYears(12), 4);
  assert.equal(filterReplacementsInFiveYears(6), 9);
  assert.equal(filterReplacementsInFiveYears(9), 6);
  assert.equal(filterReplacementsInFiveYears(8), 7);
});
