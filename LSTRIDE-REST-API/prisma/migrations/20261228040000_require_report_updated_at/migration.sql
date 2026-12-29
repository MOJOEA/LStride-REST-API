UPDATE "reports"
SET "updatedAt" = COALESCE("updatedAt", "createdAt")
WHERE "updatedAt" IS NULL;

ALTER TABLE "reports" ALTER COLUMN "updatedAt" SET NOT NULL;
