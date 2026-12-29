
import { Prisma } from "@prisma/client";
import { prisma } from "../lib/prisma";
import { type NotificationHistoryCursor, type NotificationHistoryItem, CreateNotificationInput } from "../model/notification.model";

type NotificationClient = Pick<Prisma.TransactionClient, "notification">;

// ฟังก์ชัน: สร้างการแจ้งเตือน
export const createNotification = (
  input: CreateNotificationInput,
  client: NotificationClient = prisma,
) => client.notification.create({ data: input });

// ฟังก์ชัน: สร้างการแจ้งเตือนกิจกรรมคลับ
export const createClubActivityNotification = (event: { id: string; clubId: string; creatorId: string; clubName: string }) =>
  prisma.notification.createMany({
    data: { 
      receiverId: null, 
      clubId: event.clubId, 
      userId: event.creatorId, 
      clubEventId: event.id, 
      type: "CLUB_ACTIVITY", 
      title: `ใกล้ถึงกิจกรรมกลุ่ม ${event.clubName}` 
    },
    skipDuplicates: true,
  });

// ฟังก์ชัน: สร้างการแจ้งเตือนแม่แบบใหม่
export const createNewWorkoutTemplateNotification = (template: { id: string; creatorId: string; creatorName: string; name: string }) =>
  prisma.notification.create({
    data: { 
      receiverId: null, 
      templateId: template.id, 
      userId: template.creatorId, 
      type: "NEW_WORKOUT_TEMPLATE", 
      title: `${template.creatorName} สร้างแม่แบบ ${template.name}` 
    },
  });

// ฟังก์ชัน: สร้างการแจ้งเตือนผู้ติดตามใหม่
export const createNewFollowerNotification = async ( receiverId: string, followerId: string, followerName: string, client?: NotificationClient,) => {
  const db = client ?? prisma;
  const existing = await db.notification.findFirst({ where: { receiverId, userId: followerId, type: "NEW_FOLLOWER" }, select: { id: true },});
  if (existing) return null;

  return createNotification({
    receiverId,
    userId: followerId,
    type: "NEW_FOLLOWER",
    title: `${followerName} เริ่มติดตามคุณ`,
  }, db);
};

// ฟังก์ชัน: สร้างการแจ้งเตือนเชิญเข้ากลุ่ม
export const createClubInvitationNotification = async (
  receiverId: string,
  inviterId: string,
  inviterName: string,
  clubId: string,
  clubName: string,
  client?: NotificationClient,
) => {
  const db = client ?? prisma;
  const existing = await db.notification.findFirst({
    where: { receiverId, clubId, type: "CLUB_INVITATION" },
    select: { id: true },
  });
  if (existing) return null;

  return createNotification({
    receiverId,
    userId: inviterId,
    clubId,
    type: "CLUB_INVITATION",
    title: `${inviterName} เชิญคุณเข้าร่วมกลุ่ม ${clubName}`,
  }, db);
};

export const inviteMember = async (clubId: string, inviterId: string, targetUserId: string) => {
  return prisma.$transaction(async (tx) => {
    const club = await tx.club.findUnique({
      where: { id: clubId },
      select: { creatorId: true },
    });
    if (!club) throw new Error("CLUB_NOT_FOUND");

    if (inviterId === targetUserId) throw new Error("CANNOT_INVITE_SELF");

    const isMember = await tx.clubMember.findUnique({
      where: { userId_clubId: { userId: inviterId, clubId } },
      select: { id: true },
    });
    if (!isMember && club.creatorId !== inviterId) throw new Error("NOT_MEMBER");

    const [targetUser, inviter, existingMember, existingInvitation] = await Promise.all([
      tx.user.findUnique({ where: { id: targetUserId }, select: { id: true } }),
      tx.user.findUnique({ where: { id: inviterId }, select: { id: true } }),
      tx.clubMember.findUnique({
        where: { userId_clubId: { userId: targetUserId, clubId } },
        select: { id: true },
      }),
      tx.notification.findFirst({
        where: { receiverId: targetUserId, clubId, type: "CLUB_INVITATION" },
        select: { id: true },
      }),
    ]);

    if (!targetUser) throw new Error("USER_NOT_FOUND");
    if (!inviter) throw new Error("USER_NOT_FOUND");
    if (existingMember) throw new Error("ALREADY_MEMBER");
    if (existingInvitation) throw new Error("INVITATION_ALREADY_SENT");
  });
};

const decodeHistoryCursor = (value?: string): NotificationHistoryCursor | undefined => {
  if (!value) return undefined;

  try {
    const parsed = JSON.parse(Buffer.from(value, "base64url").toString("utf8"));
    if (
      typeof parsed.id !== "string" ||
      typeof parsed.type !== "string" ||
      typeof parsed.createdAt !== "string" ||
      Number.isNaN(Date.parse(parsed.createdAt))
    ) throw new Error("Invalid cursor");

    return { id: parsed.id, type: parsed.type, createdAt: new Date(parsed.createdAt) };
  } catch {
    throw new Error("INVALID_CURSOR");
  }
};

const encodeHistoryCursor = (item: NotificationHistoryCursor) =>
  Buffer.from(JSON.stringify({ ...item, createdAt: item.createdAt.toISOString() })).toString("base64url");

// ฟังก์ชัน: ดึงข้อมูลการแจ้งเตือน
export const getNotifications = async (uid: string, limit: number, cursorToken?: string) => {
  const cursor = decodeHistoryCursor(cursorToken);
  const since = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
  const cursorFilter = cursor
    ? Prisma.sql`AND (
        n."createdAt" < ${cursor.createdAt}
        OR (
          n."createdAt" = ${cursor.createdAt}
          AND (
            n."type"::text > ${cursor.type}
            OR (n."type"::text = ${cursor.type} AND n."id" < ${cursor.id})
          )
        )
      )`
    : Prisma.empty;

  const rows = await prisma.$queryRaw<NotificationHistoryItem[]>(Prisma.sql`
    SELECT n."id", COALESCE(n."receiverId", ${uid}::text) AS "receiverId",
      n."userId", n."clubId", n."templateId", n."clubEventId" AS "eventId",
      n."type"::text AS "type", n."title", n."createdAt",
      CASE WHEN c."id" IS NULL THEN NULL::jsonb ELSE jsonb_build_object('id', c."id", 'name', c."name", 'profileImage', c."profileImage") END AS "club",
      CASE WHEN u."id" IS NULL THEN NULL::jsonb ELSE jsonb_build_object('id', u."id", 'name', u."name", 'email', u."email", 'profileImage', u."profileImage") END AS "user"
    FROM "notifications" n
    LEFT JOIN "clubs" c ON c."id" = n."clubId"
    LEFT JOIN "workout_templates" wt ON wt."id" = n."templateId"
    LEFT JOIN "users" u ON u."id" = n."userId"
    WHERE n."createdAt" >= ${since} AND (
      (n."receiverId" = ${uid} AND n."type" IN ('NEW_FOLLOWER'::"NotificationType", 'CLUB_INVITATION'::"NotificationType"))
      OR (n."receiverId" IS NULL AND n."type" = 'CLUB_ACTIVITY'::"NotificationType" AND EXISTS (
        SELECT 1 FROM "club_members" cm WHERE cm."clubId" = n."clubId" AND cm."userId" = ${uid} AND n."createdAt" >= cm."joinedAt"
      ))
      OR (n."receiverId" IS NULL AND n."type" = 'NEW_WORKOUT_TEMPLATE'::"NotificationType" AND wt."visibility" <> 'PRIVATE'::"Visibility" AND EXISTS (
        SELECT 1 FROM "follows" f WHERE f."followerId" = ${uid} AND f."followingId" = wt."creatorId" AND wt."createdAt" >= f."createdAt"
      ))
    )
    ${cursorFilter}
    ORDER BY n."createdAt" DESC, n."type" ASC, n."id" DESC
    LIMIT ${limit + 1}
  `);

  const hasMore = rows.length > limit;
  const data = hasMore ? rows.slice(0, limit) : rows;
  const lastItem = data[data.length - 1];

  return {
    data,
    nextCursor: hasMore && lastItem ? encodeHistoryCursor(lastItem) : null,
  };
};

export const deleteNotification = async (uid: string, nid: string) => {
  const result = await prisma.notification.deleteMany({
    where: { id: nid, receiverId: uid },
  });

  if (result.count === 0) throw new Error("NOTIFICATION_NOT_FOUND");
};
