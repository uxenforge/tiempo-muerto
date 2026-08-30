// Cálculo del resultado: compute(a, h).
"use strict";

function compute(a, h) {
  var yearsHabit = Math.max(0, a - START_AGE);
  var burnedYears = yearsHabit * (h / 24);
  var burnedHours = yearsHabit * 365.25 * h;
  var remaining = Math.max(0, LIFE - a);
  var futureYears = remaining * (h / 24);
  return {
    age: a, h: h,
    burnedYears: burnedYears,
    burnedHours: burnedHours,
    burnedDays: burnedHours / 24,
    awakePct: (h / AWAKE) * 100,
    futureYears: futureYears,
    totalYears: burnedYears + futureYears,
    remaining: remaining
  };
}
