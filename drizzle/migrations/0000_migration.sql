CREATE TABLE public.survey_responses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  answers jsonb NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.survey_responses TO anon, authenticated;
GRANT ALL ON public.survey_responses TO service_role;
ALTER TABLE public.survey_responses ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Chiunque può inviare risposte" ON public.survey_responses
  FOR INSERT TO anon, authenticated
  WITH CHECK (jsonb_typeof(answers) = 'object' AND pg_column_size(answers) < 8000);