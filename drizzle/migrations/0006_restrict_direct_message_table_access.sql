REVOKE ALL ON TABLE public.direct_conversations FROM anon, authenticated;
GRANT SELECT ON TABLE public.direct_conversations TO authenticated;
GRANT ALL ON TABLE public.direct_conversations TO service_role;

REVOKE ALL ON TABLE public.direct_messages FROM anon, authenticated;
GRANT SELECT ON TABLE public.direct_messages TO authenticated;
GRANT ALL ON TABLE public.direct_messages TO service_role;