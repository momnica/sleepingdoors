import { z } from "zod";

export const surveyAcknowledgementSchema = z.literal(true, {
  errorMap: () => ({ message: "Conferma di aver letto lo scopo del questionario prima di iniziare." }),
});