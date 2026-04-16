
ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS age integer,
  ADD COLUMN IF NOT EXISTS gender text,
  ADD COLUMN IF NOT EXISTS height_cm numeric,
  ADD COLUMN IF NOT EXISTS weight_kg numeric,
  ADD COLUMN IF NOT EXISTS activity_level text DEFAULT 'moderate',
  ADD COLUMN IF NOT EXISTS goal text DEFAULT 'maintain',
  ADD COLUMN IF NOT EXISTS dietary_preference text DEFAULT 'no_restriction',
  ADD COLUMN IF NOT EXISTS onboarding_completed boolean DEFAULT false;
