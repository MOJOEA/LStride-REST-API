import { prisma } from "../lib/prisma";
import { sendClubEventReminderNotification } from "../utils/firebase/notification";
import { createClubActivityNotification } from "./notification.service";

const reminderLeadTimeMs = 60 * 60 * 1000;
const pollIntervalMs = 30 * 1000;
let isCheckingReminders = false;

const checkClubEventReminders = async () => {
  if (isCheckingReminders) return;
  isCheckingReminders = true;

  try {
    const now = new Date();
    const reminderCutoff = new Date(now.getTime() + reminderLeadTimeMs);
    const events = await prisma.clubEvents.findMany({
      where: {
        scheduledAt: { gt: now, lte: reminderCutoff },
        reminderNotification: { is: null },
      },
      include: { club: { select: { name: true } } },
      orderBy: { scheduledAt: "asc" },
      take: 100,
    });

    for (const event of events) {
      try {
        const claim = await createClubActivityNotification({ id: event.id, clubId: event.clubId, creatorId: event.creatorId, clubName: event.club.name });

        // The unique clubEventId lets only one server instance send this reminder.
        if (claim.count === 0) continue;

        await sendClubEventReminderNotification(
          event.clubId,
          event.club.name,
          event.id,
          event.description,
          event.scheduledAt,
        );
      } catch (error) {
        console.error(`Failed to process club event reminder ${event.id}:`, error);
      }
    }
  } catch (error) {
    console.error("Failed to check club event reminders:", error);
  } finally {
    isCheckingReminders = false;
  }
};

export const startClubEventReminderScheduler = () => {
  void checkClubEventReminders();
  const timer = setInterval(() => void checkClubEventReminders(), pollIntervalMs);
  timer.unref();
};
