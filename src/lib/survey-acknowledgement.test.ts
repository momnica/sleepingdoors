import { test } from "node:test";
import assert from "node:assert/strict";
import { surveyAcknowledgementSchema } from "./survey-acknowledgement.ts";

test("survey requires an explicit acknowledgement before starting", () => {
  assert.equal(surveyAcknowledgementSchema.safeParse(false).success, false);
  assert.equal(surveyAcknowledgementSchema.safeParse(undefined).success, false);
  assert.equal(surveyAcknowledgementSchema.safeParse("true").success, false);
  assert.equal(surveyAcknowledgementSchema.safeParse(true).success, true);
});