import { prisma } from "../src/lib/prisma";

const clearNotifications = async () => {
  try {
    const result = await prisma.notification.deleteMany();
    console.log(`Deleted ${result.count} notification(s).`);
  } catch (error) {
    console.error("Failed to clear notifications:", error);
    process.exitCode = 1;
  } finally {
    await prisma.$disconnect();
  }
};

void clearNotifications();
