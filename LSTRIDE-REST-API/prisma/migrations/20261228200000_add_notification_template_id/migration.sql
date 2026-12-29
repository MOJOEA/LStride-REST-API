ALTER TABLE "notifications" ADD COLUMN "templateId" TEXT;

CREATE UNIQUE INDEX "notifications_templateId_key"
  ON "notifications"("templateId");

ALTER TABLE "notifications"
  ADD CONSTRAINT "notifications_templateId_fkey"
  FOREIGN KEY ("templateId") REFERENCES "workout_templates"("id")
  ON DELETE CASCADE ON UPDATE CASCADE;
