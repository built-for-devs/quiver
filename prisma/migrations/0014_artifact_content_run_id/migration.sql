-- AlterTable
ALTER TABLE "artifacts" ADD COLUMN     "runId" TEXT;

-- AlterTable
ALTER TABLE "content_pieces" ADD COLUMN     "runId" TEXT;

-- CreateIndex
CREATE INDEX "artifacts_runId_idx" ON "artifacts"("runId");

-- CreateIndex
CREATE INDEX "content_pieces_runId_idx" ON "content_pieces"("runId");

