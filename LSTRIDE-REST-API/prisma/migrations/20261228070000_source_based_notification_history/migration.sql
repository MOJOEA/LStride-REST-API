DELETE FROM "notifications"
WHERE "type" IN (
  'CLUB_ACTIVITY'::"NotificationType",
  'NEW_WORKOUT_TEMPLATE'::"NotificationType"
);

ALTER TABLE "notifications" DROP CONSTRAINT IF EXISTS "notifications_templateId_fkey";
DROP INDEX IF EXISTS "notifications_templateId_idx";
ALTER TABLE "notifications" DROP COLUMN IF EXISTS "templateId";
ALTER TABLE "notifications" DROP COLUMN IF EXISTS "readAt";

CREATE INDEX IF NOT EXISTS "workout_templates_creatorId_createdAt_id_idx"
  ON "workout_templates"("creatorId", "createdAt", "id");
CREATE INDEX IF NOT EXISTS "club_events_clubId_createdAt_id_idx"
  ON "club_events"("clubId", "createdAt", "id");
CREATE INDEX IF NOT EXISTS "notifications_receiverId_clubId_type_idx"
  ON "notifications"("receiverId", "clubId", "type");
