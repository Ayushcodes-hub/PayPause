-- PayPause migration 005: align recovery credential disclosure with API schema.
-- The API intentionally records a categorical answer, not a banking credential.

DO $$
DECLARE
    current_type text;
BEGIN
    SELECT data_type
      INTO current_type
      FROM information_schema.columns
     WHERE table_schema = 'public'
       AND table_name = 'recovery_incidents'
       AND column_name = 'credentials_disclosed';

    IF current_type = 'boolean' THEN
        ALTER TABLE public.recovery_incidents
            ALTER COLUMN credentials_disclosed DROP DEFAULT;

        ALTER TABLE public.recovery_incidents
            ALTER COLUMN credentials_disclosed TYPE text
            USING CASE
                WHEN credentials_disclosed IS TRUE THEN 'yes'
                ELSE 'not_sure'
            END;
    END IF;
END $$;

UPDATE public.recovery_incidents
   SET credentials_disclosed = 'not_sure'
 WHERE credentials_disclosed IS NULL
    OR btrim(credentials_disclosed) = '';

ALTER TABLE public.recovery_incidents
    ALTER COLUMN credentials_disclosed SET DEFAULT 'not_sure';

ALTER TABLE public.recovery_incidents
    ALTER COLUMN credentials_disclosed SET NOT NULL;