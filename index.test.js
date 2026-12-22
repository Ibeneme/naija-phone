import assert from "node:assert/strict";
import test from "node:test";
import { isSame, isValid, mask, parse, toE164 } from "./index.js";

test("every common form gives the same number", () => {
  for (const text of ["08031234567", "8031234567", "2348031234567", "+234 803 123 4567", "+234 (0) 803-123-4567", "002348031234567", " 0803.123.4567 "]) {
    assert.equal(toE164(text), "+2348031234567", text);
  }
});

test("all the details", () => {
  assert.deepEqual(parse("08051234567"), { e164: "+2348051234567", local: "08051234567", pretty: "0805 123 4567", network: "Glo" });
  assert.equal(parse("09091234567").network, "9mobile");
  assert.equal(parse("08001234567").network, null);
});

test("anything else is refused", () => {
  for (const bad of ["", "0803123456", "080312345678", "+448031234567", "+08031234567", "01 234 5678", "0603 123 4567", "0803 123 456O", "call 08031234567", 8031234567, null]) {
    assert.equal(isValid(bad), false, String(bad));
  }
});

test("comparing and hiding", () => {
  assert.equal(isSame("0803 123 4567", "+2348031234567"), true);
  assert.equal(isSame("0803 123 4567", "0803 123 4568"), false);
  assert.equal(isSame("nope", "nope"), false);
  assert.equal(mask("+2348031234567"), "0803 *** 4567");
  assert.equal(mask("nope"), null);
});
