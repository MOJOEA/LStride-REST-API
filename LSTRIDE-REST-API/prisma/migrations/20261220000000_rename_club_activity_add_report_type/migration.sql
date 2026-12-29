-- Rename the activity table while preserving its existing records.
ALTER TABLE "club_activities" RENAME TO "club_events";
ALTER TABLE "club_events" RENAME CONSTRAINT "club_activities_pkey" TO "club_events_pkey";
ALTER TABLE "club_events" RENAME CONSTRAINT "club_activities_clubId_fkey" TO "club_events_clubId_fkey";
ALTER TABLE "club_events" RENAME CONSTRAINT "club_activities_creatorId_fkey" TO "club_events_creatorId_fkey";
ALTER INDEX "club_activities_clubId_idx" RENAME TO "club_events_clubId_idx";
ALTER INDEX "club_activities_scheduledAt_idx" RENAME TO "club_events_scheduledAt_idx";

ALTER TABLE "club_events" ADD COLUMN "title" TEXT;
UPDATE "club_events" SET "title" = "description";
ALTER TABLE "club_events" ALTER COLUMN "title" SET NOT NULL;

CREATE TYPE "ReportType" AS ENUM (
  'SPAM',
  'HARASSMENT',
  'INAPPROPRIATE_CONTENT',
  'FALSE_INFORMATION',
  'VIOLENCE',
  'OTHER'
);
ALTER TABLE "reports" ADD COLUMN "type" "ReportType" NOT NULL DEFAULT 'OTHER';
