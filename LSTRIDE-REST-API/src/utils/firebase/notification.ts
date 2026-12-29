import { getMessaging, type Message } from "firebase-admin/messaging";
import { getChatroomMemberTokens, getFCMTokens, getFollowerFCMTokenBatches } from "../../services/fcm.service";
import { getClubChatId } from "../../services/chatroom.service";

const messaging = getMessaging();
const tokenBatchSize = 500;

const sendPushNotification = async (tokens: string[], title: string, body: string, data: Record<string, string>) => {
  const uniqueTokens = [...new Set(tokens.filter(Boolean))];
  const notificationType = data.type ?? "UNKNOWN";
  let successCount = 0;
  let failureCount = 0;

  if (uniqueTokens.length === 0) {
    console.warn(`[NOTIFICATION SKIPPED] type=${notificationType}; no FCM tokens found`);
    return { successCount, failureCount };
  }

  const payloadData: Record<string, string> = {
    ...data,
    title: String(title),
    body: String(body),
  };

  for (let i = 0; i < uniqueTokens.length; i += tokenBatchSize) {
    const response = await messaging.sendEachForMulticast({
      tokens: uniqueTokens.slice(i, i + tokenBatchSize),
      notification: {
        title: String(title),
        body: String(body),
      },
      data: payloadData,
      android: { priority: "high", notification: { sound: "default" } },
    });
    successCount += response.successCount;
    failureCount += response.failureCount;
  }

  console.log(`[NOTIFICATION RESULT] type=${notificationType}; success=${successCount}; failure=${failureCount}`);
  return { successCount, failureCount };
};

export const sendChatNotification = async (
  chatId: string,
  senderId: string,
  title: string,
  messageText: string,
): Promise<string | null> => {
  const fcmPayload: Message = {
    topic: `chat_room_${chatId}`,
    notification: {
      title: String(title),
      body: String(messageText),
    },
    data: {
      roomId: String(chatId),
      senderId: String(senderId),
      title: String(title),
      messageText: String(messageText),
      type: "CHAT_MESSAGE",
    },
    android: {
      priority: "high",
      notification: { channelId: "chat_messages_channel", sound: "default" },
    },
  };

  try {
    console.log(`[NOTIFICATION SENDING] Topic: chat_room_${chatId} [FROM] user: ${senderId}`);
    const responseId = await messaging.send(fcmPayload);
    console.log(`[NOTIFICATION SUCCESS] Message ID: ${responseId}`);
    return responseId;
  } catch (error) {
    console.error(`[NOTIFICATION ERROR] Topic: chat_room_${chatId}:`, error);
    return null;
  }
};

export const sendNewFollowerNotification = async (
  followerId: string,
  followerName: string,
  followedUserId: string,
) => sendPushNotification(await getFCMTokens(followedUserId), "มีผู้ติดตามใหม่", `${followerName} เริ่มติดตามคุณ`, { type: "NEW_FOLLOWER", followerId });

export const sendClubInvitationNotification = async (
  receiverId: string,
  inviterName: string,
  clubId: string,
  clubName: string,
) => sendPushNotification(await getFCMTokens(receiverId), "คำเชิญเข้าร่วมกลุ่ม", `${inviterName} เชิญคุณเข้าร่วมกลุ่ม ${clubName}`, { type: "CLUB_INVITATION", clubId, inviterName, clubName });

export const sendNewWorkoutTemplateNotification = async (
  creatorId: string,
  creatorName: string,
  templateId: string,
  templateName: string,
) => {
  let successCount = 0;
  let failureCount = 0;
  const pendingBatches: Promise<void>[] = [];

  const sendBatch = async (tokens: string[]) => {
    try {
      const result = await sendPushNotification(
        tokens,
        "แม่แบบการออกกำลังกายใหม่",
        `${creatorName} สร้างแม่แบบ ${templateName}`,
        { type: "NEW_WORKOUT_TEMPLATE", creatorId, templateId },
      );
      successCount += result.successCount;
      failureCount += result.failureCount;
    } catch (error) {
      failureCount += tokens.length;
      console.error("Failed to send a workout template notification batch:", error);
    }
  };

  for await (const tokens of getFollowerFCMTokenBatches(creatorId)) {
    pendingBatches.push(sendBatch(tokens));
    if (pendingBatches.length === 4) {
      await Promise.all(pendingBatches);
      pendingBatches.length = 0;
    }
  }
  await Promise.all(pendingBatches);

  return { successCount, failureCount };
};

export const sendClubEventReminderNotification = async (
  clubId: string,
  clubName: string,
  eventId: string,
  description: string,
  scheduledAt: Date | string,
) => {
  const chatId = await getClubChatId(clubId);
  if (!chatId) return { successCount: 0, failureCount: 0 };

  const eventDate = new Date(scheduledAt);
  const localTime = eventDate.toLocaleString("th-TH", { timeZone: "Asia/Bangkok" });
  return sendPushNotification(
    await getChatroomMemberTokens(chatId),
    `ใกล้ถึงกิจกรรมกลุ่ม ${clubName}`,
    `${description} · ${localTime}`,
    { type: "CLUB_EVENT_REMINDER", clubId, clubName, eventId, scheduledAt: eventDate.toISOString() },
  );
};
