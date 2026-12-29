ALTER TABLE "notifications" ADD COLUMN "title" TEXT NOT NULL DEFAULT '';

UPDATE "notifications"
SET "title" = CASE "type"
  WHEN 'CLUB_ACTIVITY' THEN 'ใกล้ถึงกิจกรรมกลุ่ม ' || COALESCE((
    SELECT c."name" FROM "clubs" c WHERE c."id" = "notifications"."clubId"
  ), '')
  WHEN 'NEW_FOLLOWER' THEN 'มีผู้ติดตามใหม่'
  WHEN 'NEW_WORKOUT_TEMPLATE' THEN 'แม่แบบการออกกำลังกายใหม่'
  WHEN 'CLUB_INVITATION' THEN 'คำเชิญเข้าร่วมกลุ่ม'
  ELSE 'แจ้งเตือน'
END;

ALTER TABLE "notifications" ALTER COLUMN "title" DROP DEFAULT;
