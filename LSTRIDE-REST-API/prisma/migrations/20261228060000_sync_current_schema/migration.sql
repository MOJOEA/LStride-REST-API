ALTER TABLE "chat_members"
  DROP COLUMN IF EXISTS "createdAt",
  DROP COLUMN IF EXISTS "updatedAt";

ALTER TABLE "club_events"
  ADD COLUMN IF NOT EXISTS "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;
ALTER TABLE "club_events" ALTER COLUMN "updatedAt" DROP DEFAULT;

ALTER TABLE "fcm_tokens" DROP COLUMN IF EXISTS "updatedAt";
ALTER TABLE "likes" DROP COLUMN IF EXISTS "createdAt";

DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema = current_schema()
      AND table_name = 'reports'
      AND column_name = 'reviewedAt'
  ) AND NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema = current_schema()
      AND table_name = 'reports'
      AND column_name = 'updatedAt'
  ) THEN
    UPDATE "reports"
    SET "reviewedAt" = COALESCE("reviewedAt", "createdAt");
    ALTER TABLE "reports" ALTER COLUMN "reviewedAt" SET NOT NULL;
    ALTER TABLE "reports" RENAME COLUMN "reviewedAt" TO "updatedAt";
  END IF;
END $$;
