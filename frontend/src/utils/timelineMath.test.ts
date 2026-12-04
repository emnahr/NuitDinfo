import test from 'node:test';
import assert from 'node:assert/strict';
import {
  MIN_YEAR,
  MAX_YEAR,
  ERA_METAS,
  clampYear,
  getEraForYear,
  isSpeculativeYear,
  yearToProgress,
  progressToYear,
  getPreviousYear,
  getNextYear,
  getScrollYForYear,
  getYearFromScrollY,
  getAllYears,
  type YearAnchor,
} from './timelineMath';

test('ERA_METAS covers continuous 2006 to 2046 span without gaps', () => {
  assert.equal(ERA_METAS[0].startYear, MIN_YEAR);
  assert.equal(ERA_METAS[ERA_METAS.length - 1].endYear, MAX_YEAR);
  for (let i = 0; i < ERA_METAS.length - 1; i++) {
    assert.equal(ERA_METAS[i].endYear + 1, ERA_METAS[i + 1].startYear);
  }
});

test('getEraForYear and isSpeculativeYear classify history vs future speculation', () => {
  assert.equal(getEraForYear(2006).id, 'era-2006-2010');
  assert.equal(getEraForYear(2013).id, 'era-2011-2015');
  assert.equal(getEraForYear(2019).id, 'era-2016-2020');
  assert.equal(getEraForYear(2024).id, 'era-2021-2024');
  assert.equal(getEraForYear(2025).id, 'era-2025-2030');
  assert.equal(getEraForYear(2046).id, 'era-2031-2046');

  assert.equal(isSpeculativeYear(2008), false);
  assert.equal(isSpeculativeYear(2024), false);
  assert.equal(isSpeculativeYear(2025), true);
  assert.equal(isSpeculativeYear(2046), true);
});

test('yearToProgress and progressToYear round-trip accurately and clamp bounds', () => {
  assert.equal(yearToProgress(2006), 0);
  assert.equal(yearToProgress(2046), 1);
  assert.equal(yearToProgress(2026), 0.5);
  assert.equal(progressToYear(0), 2006);
  assert.equal(progressToYear(1), 2046);
  assert.equal(progressToYear(0.5), 2026);
  assert.equal(clampYear(1999), 2006);
  assert.equal(clampYear(2099), 2046);
});

test('previous and next year step cleanly within 2006..2046', () => {
  assert.equal(getPreviousYear(2006), 2006);
  assert.equal(getPreviousYear(2015), 2014);
  assert.equal(getNextYear(2046), 2046);
  assert.equal(getNextYear(2024), 2025);
  assert.equal(getAllYears().length, 41);
});

test('piecewise linear anchor interpolation maps scrollY <-> year accurately', () => {
  const anchors: YearAnchor[] = [
    { year: 2006, scrollY: 0 },
    { year: 2011, scrollY: 1000 },
    { year: 2021, scrollY: 3000 },
    { year: 2046, scrollY: 8000 },
  ];

  assert.equal(getScrollYForYear(2006, anchors), 0);
  assert.equal(getScrollYForYear(2016, anchors), 2000);
  assert.equal(getScrollYForYear(2046, anchors), 8000);

  assert.equal(getYearFromScrollY(0, anchors), 2006);
  assert.equal(getYearFromScrollY(2000, anchors), 2016);
  assert.equal(getYearFromScrollY(8000, anchors), 2046);
});
