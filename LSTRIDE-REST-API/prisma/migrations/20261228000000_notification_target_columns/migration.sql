-- Preserve template IDs that were previously stored in the generic JSON payload.
ALTER TABLE "notifications" ADD COLUMN "templateId" TEXT;

UPDATE "notifications"
SET "templateId" = "data"->>'templateId'
WHERE "templateId" IS NULL
  AND "data" IS NOT NULL
  AND "data" ? 'templateId'
  AND EXISTS (
    SELECT 1 FROM "workout_templates" wt
    WHERE wt."id" = "notifications"."data"->>'templateId'
  );

ALTER TABLE "notifications" DROP COLUMN "data";

ALTER TABLE "notifications" DROP CONSTRAINT IF EXISTS "notifications_clubId_fkey";
UPDATE "notifications" n SET "userId" = NULL
WHERE "userId" IS NOT NULL AND NOT EXISTS (SELECT 1 FROM "users" u WHERE u."id" = n."userId");
UPDATE "notifications" n SET "clubId" = NULL
WHERE "clubId" IS NOT NULL AND NOT EXISTS (SELECT 1 FROM "clubs" c WHERE c."id" = n."clubId");
ALTER TABLE "notifications" ADD CONSTRAINT "notifications_clubId_fkey"
  FOREIGN KEY ("clubId") REFERENCES "clubs"("id") ON DELETE SET NULL ON UPDATE CASCADE;

ALTER TABLE "notifications" ADD CONSTRAINT "notifications_userId_fkey"
  FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE "notifications" ADD CONSTRAINT "notifications_templateId_fkey"
  FOREIGN KEY ("templateId") REFERENCES "workout_templates"("id") ON DELETE SET NULL ON UPDATE CASCADE;

DROP INDEX IF EXISTS "notifications_receiverId_idx";
DROP INDEX IF EXISTS "notifications_createdAt_idx";
CREATE INDEX "notifications_receiverId_createdAt_idx" ON "notifications"("receiverId", "createdAt");
CREATE INDEX "notifications_userId_idx" ON "notifications"("userId");
CREATE INDEX "notifications_templateId_idx" ON "notifications"("templateId");
