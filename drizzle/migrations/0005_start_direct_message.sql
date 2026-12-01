CREATE OR REPLACE FUNCTION public.start_direct_message(_recipient_email text, _body text)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $function$
BEGIN
  PERFORM public.send_direct_message(NULL, _recipient_email, _body);
END;
$function$;
REVOKE ALL ON FUNCTION public.start_direct_message(text, text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.start_direct_message(text, text) TO authenticated;