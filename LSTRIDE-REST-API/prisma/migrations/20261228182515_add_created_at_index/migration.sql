/*
  Warnings:

  - You are about to drop the column `recordedAt` on the `body_progress` table. All the data in the column will be lost.
  - Added the required column `updatedAt` to the `body_progress` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "body_progress_recordedAt_idx";

-- AlterTable
ALTER TABLE "body_progress" DROP COLUMN "recordedAt",
ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL;

-- AlterTable
ALTER TABLE "chat_members" ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- CreateIndex
CREATE INDEX "body_progress_createdAt_idx" ON "body_progress"("createdAt");

-- CreateIndex
CREATE INDEX "chat_members_createdAt_idx" ON "chat_members"("createdAt");

-- CreateIndex
CREATE INDEX "chatrooms_createdAt_idx" ON "chatrooms"("createdAt");

-- CreateIndex
CREATE INDEX "exercises_createdAt_idx" ON "exercises"("createdAt");

-- CreateIndex
CREATE INDEX "fcm_tokens_createdAt_idx" ON "fcm_tokens"("createdAt");

-- CreateIndex
CREATE INDEX "follows_createdAt_idx" ON "follows"("createdAt");

-- CreateIndex
CREATE INDEX "reports_createdAt_idx" ON "reports"("createdAt");

-- CreateIndex
CREATE INDEX "saved_templates_createdAt_idx" ON "saved_templates"("createdAt");

-- CreateIndex
CREATE INDEX "workout_template_details_createdAt_idx" ON "workout_template_details"("createdAt");

-- CreateIndex
CREATE INDEX "workout_templates_createdAt_idx" ON "workout_templates"("createdAt");
