-- CreateTable
CREATE TABLE "decisions" (
    "id" TEXT NOT NULL,
    "createdBy" TEXT NOT NULL,
    "skill" TEXT,
    "type" TEXT NOT NULL DEFAULT 'yes_no',
    "question" TEXT NOT NULL,
    "summary" TEXT,
    "artifactId" TEXT,
    "contentId" TEXT,
    "evidenceUrl" TEXT,
    "recommend" TEXT,
    "reason" TEXT,
    "score" DOUBLE PRECISION,
    "options" JSONB,
    "action" JSONB,
    "status" TEXT NOT NULL DEFAULT 'pending',
    "answer" JSONB,
    "answeredBy" TEXT,
    "answeredAt" TIMESTAMP(3),
    "resultUrl" TEXT,
    "error" TEXT,
    "completedAt" TIMESTAMP(3),
    "completionNote" TEXT,
    "idempotencyKey" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "decisions_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "decisions_idempotencyKey_key" ON "decisions"("idempotencyKey");

-- CreateIndex
CREATE INDEX "decisions_status_createdAt_idx" ON "decisions"("status", "createdAt");

-- CreateIndex
CREATE INDEX "decisions_createdAt_idx" ON "decisions"("createdAt");


-- Row-level security, with no policies: the Data API's anon and
-- authenticated roles see nothing; the owner (Prisma) bypasses RLS.
DO $$
DECLARE
    t text;
BEGIN
    FOREACH t IN ARRAY ARRAY['decisions']
    LOOP
        IF to_regclass(format('public.%I', t)) IS NOT NULL THEN
            EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', t);
        END IF;
    END LOOP;
END
$$;
