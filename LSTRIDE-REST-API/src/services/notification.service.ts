
import { prisma } from "../lib/prisma";
import { notificationListInclude } from "../model/notification.model";

// ฟังก์ชัน: ดึงรายการแจ้งเตือนของผู้ใช้
export const getNotifications = async (uid: string, limit: number, start: number) => {
  return prisma.notification.findMany({
    where: { receiverId: uid },
    include: notificationListInclude,
    orderBy: { createdAt: "desc" },
    take: limit,
    skip: start,
  });
};
