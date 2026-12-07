export const OTHER_OPTION = "Altro";

export const MAX_OTHER_CHARS = 250;

export function isOtherAnswer(answer: string | undefined): boolean {
  return answer === OTHER_OPTION;
}

export function clampOtherText(text: string): string {
  return text.slice(0, MAX_OTHER_CHARS);
}

/**
 * Merged payload stored in the database: every answer plus, for the questions
 * answered with "Altro", the optional free-text note under `<id>_altro`.
 */
export function buildSurveyPayload(
  answers: Record<string, string>,
  otherTexts: Record<string, string>,
): Record<string, string> {
  const payload: Record<string, string> = { ...answers };
  for (const [id, text] of Object.entries(otherTexts)) {
    if (answers[id] !== OTHER_OPTION) continue;
    const trimmed = text.trim();
    if (!trimmed) continue;
    payload[`${id}_altro`] = clampOtherText(trimmed);
  }
  return payload;
}
