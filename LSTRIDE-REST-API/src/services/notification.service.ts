
import { prisma } from "../lib/prisma";

// ฟังก์ชัน: ดึงรายการแจ้งเตือนของผู้ใช้
export const getNotifications = async (uid: string, limit: number, start: number) => {
  return prisma.notification.findMany({
    where: { receiverId: uid },
    include: {
      club: {
        select: {
          id: true,
          name: true,
          profileImage: true,
        },
      },
    },
    orderBy: { createdAt: "desc" },
    take: limit,
    skip: start,
  });
};
