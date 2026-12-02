-- Enable row-level security on every Quiver table, with no policies.
--
-- On Supabase, the Data API (PostgREST) exposes the public schema to the
-- `anon` and `authenticated` roles, which anyone with the project's public
-- anon key can use. Without RLS those roles can read and write these tables
-- directly. With RLS enabled and no policy, they get nothing.
--
-- Quiver itself is unaffected: Prisma connects as the table owner, the
-- middleware's Data API reads use the service role, and both bypass RLS.
-- FORCE ROW LEVEL SECURITY is deliberately not used, so the owner keeps
-- access.
--
-- Plain Postgres supports RLS too. The block skips any table that does not
-- exist, so it is safe on every install.
DO $$
DECLARE
    t text;
BEGIN
    FOREACH t IN ARRAY ARRAY[
        'context_versions', 'campaigns', 'sessions', 'artifacts', 'performance_logs',
        'team_members', 'notifications', 'research_entries', 'research_quotes',
        'content_pieces', 'content_distributions', 'content_metric_snapshots',
        'installed_skills', '_prisma_migrations'
    ]
    LOOP
        IF to_regclass(format('public.%I', t)) IS NOT NULL THEN
            EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', t);
        END IF;
    END LOOP;
END
$$;
