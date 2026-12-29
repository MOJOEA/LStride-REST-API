ALTER TABLE "notifications"
  ALTER COLUMN "receiverId" DROP NOT NULL,
  ADD COLUMN "clubEventId" TEXT;

CREATE UNIQUE INDEX "notifications_clubEventId_key"
  ON "notifications"("clubEventId");

ALTER TABLE "notifications"
  ADD CONSTRAINT "notifications_clubEventId_fkey"
  FOREIGN KEY ("clubEventId") REFERENCES "club_events"("id")
  ON DELETE CASCADE ON UPDATE CASCADE;
