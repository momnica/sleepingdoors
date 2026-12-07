import { test } from "node:test";
import assert from "node:assert/strict";
import {
  MAX_OTHER_CHARS,
  OTHER_OPTION,
  buildSurveyPayload,
  clampOtherText,
} from "./survey-other.ts";

test("free text typed under Altro is stored next to the answer", () => {
  const payload = buildSurveyPayload(
    { dubbio: OTHER_OPTION, risparmio: "Almeno il 30%" },
    { dubbio: "  Vorrei sapere chi altro c'è in camera  " },
  );
  assert.equal(payload["dubbio"], OTHER_OPTION);
  assert.equal(payload["dubbio_altro"], "Vorrei sapere chi altro c'è in camera");
  assert.equal(payload["risparmio"], "Almeno il 30%");
});

test("free text is dropped when the answer is not Altro or is empty", () => {
  const payload = buildSurveyPayload(
    { dubbio: "La sicurezza personale", condizioni: OTHER_OPTION },
    { dubbio: "not applicable", condizioni: "   " },
  );
  assert.equal("dubbio_altro" in payload, false);
  assert.equal("condizioni_altro" in payload, false);
});

test("free text is limited to 250 characters", () => {
  assert.equal(MAX_OTHER_CHARS, 250);
  assert.equal(clampOtherText("a".repeat(400)).length, 250);
  const payload = buildSurveyPayload({ dubbio: OTHER_OPTION }, { dubbio: "b".repeat(400) });
  assert.equal(payload["dubbio_altro"], "b".repeat(250));
});
