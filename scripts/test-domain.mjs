import { isAllowedEmail } from "../src/features/auth/domain.ts";

const cases = [
  ["a@hbplus.fit", true],
  [" A@HBPlus.FIT ", true],
  ["a@gmail.com", false],
  ["a@evilhbplus.fit", false],
  ["a@hbplus.fit.evil.com", false],
  ["a@sub.hbplus.fit", false],
  ["a@hbplus.fit@gmail.com", false],
  ["@hbplus.fit", false],
  ["hbplus.fit", false],
  ["", false],
  [null, false],
];

let failed = 0;
for (const [email, expected] of cases) {
  const got = isAllowedEmail(email, "hbplus.fit");
  if (got !== expected) failed++;
  console.log(got === expected ? "PASS" : "FAIL", JSON.stringify(email), "expected", expected);
}
console.log(failed ? `${failed} failed` : "All passed");
