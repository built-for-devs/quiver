-- Supabase PostgREST serves middleware reads; other Postgres setups may lack service_role.
DO $$
BEGIN
    IF EXISTS (SELECT 1 FROM pg_catalog.pg_roles WHERE rolname = 'service_role') THEN
        GRANT SELECT ON TABLE "public"."team_members", "public"."context_versions" TO "service_role";
    END IF;
END
$$;
