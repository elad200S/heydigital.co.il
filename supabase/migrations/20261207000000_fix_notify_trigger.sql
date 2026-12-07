-- pg_net now takes jsonb for the body; failures to notify must never block a lead insert.
CREATE OR REPLACE FUNCTION public.trigger_notify_lead()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER AS $fn$
BEGIN
  BEGIN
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
