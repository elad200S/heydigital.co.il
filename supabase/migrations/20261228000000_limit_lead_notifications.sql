-- Stop notification floods. The lead is always saved; only the notification is skipped.
-- NOTE: the live function also sends an Authorization header (added outside this repo). Do not re-run this file as is;
-- only the two-line limit check was added to the live function on 2026-12-28.
CREATE OR REPLACE FUNCTION public.trigger_notify_lead()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $fn$
BEGIN
  BEGIN
    IF (SELECT count(*) FROM public.contact_submissions WHERE created_at > now() - interval '1 hour') > 20
       OR (SELECT count(*) FROM public.contact_submissions WHERE phone = NEW.phone AND created_at > now() - interval '10 minutes') > 1 THEN
      RETURN NEW;
    END IF;
    PERFORM net.http_post(
      url     := 'https://mxhmyxbecqwdmutwjurd.supabase.co/functions/v1/notify-lead',
      headers := jsonb_build_object('Content-Type','application/json'),
      body    := to_jsonb(NEW)
    );
  EXCEPTION WHEN OTHERS THEN
    RAISE WARNING 'notify-lead failed: %', SQLERRM;
  END;
  RETURN NEW;
END;
$fn$;
