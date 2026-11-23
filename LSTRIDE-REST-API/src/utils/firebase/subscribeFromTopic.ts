import { getMessaging, Message } from "firebase-admin/messaging";
import { getUserChatIds } from "../../services/chatroom.service";
import { addFCMToken, deleteFCMToken, getFCMTokens } from "../../services/fcm.service";

// ประกาศ Instance นอกฟังก์ชัน เพื่อไม่ต้องเรียกซ้ำทุกครั้งที่ส่งข้อความ (ประหยัด CPU/Memory)
const messaging = getMessaging();

export const sendChatNotification = async (
  chatId: string,
  senderId: string,
  title: string,
  messageText: string
): Promise<string | null> => {
  const fcmPayload: Message = {
    topic: `chat_room_${chatId}`,
    data: {
      roomId: String(chatId),
      senderId: String(senderId),
      title: String(title),
      messageText: String(messageText),
    },
    android: {
      priority: 'high',
    },
  };

  try {
    console.log(`[NOTIFICATION SENDING] Topic: chat_room_${chatId} [FROM] user: ${senderId}`);
    const responseId = await messaging.send(fcmPayload);
    console.log(`[NOTIFICATION SUCCESS] Message ID: ${responseId}`);
    return responseId;
  } catch (error) {
    // ถ้า Firebase ยิงไม่ผ่าน จะเห็นสาเหตุที่แท้จริงตรงนี้ทันที!
    console.error(`[NOTIFICATION ERROR] Topic: chat_room_${chatId}:`, error);
    return null;
  }
};

// ฟังก์ชัน: ผูก FCM Token เข้ากับ Topic ทุกห้องแชท
export const handleUserLogin = async (userFcmToken: string, uid: string) => {
  try {
    await addFCMToken(uid, userFcmToken);

    const chatIds = await getUserChatIds(uid);
    if (!chatIds?.length) return;

    const results = await Promise.allSettled(
      chatIds.map(async (roomId) => {
        const topic = `chat_room_${roomId}`;
        const res = await messaging.subscribeToTopic(userFcmToken, topic);
        console.log(`[FCM LOGIN] UID: ${uid} | Token: ${userFcmToken} | Topic: chat_room_${roomId}`);
        console.log(`[FCM SUBSCRIBE RESULT] Topic: ${topic} ->`, JSON.stringify(res));
        return res;
      })
    );

    // เช็คว่ามีตัวไหนพังในระดับ Network/SDK หรือไม่
    results.forEach((result, index) => {
      if (result.status === 'rejected') {
        console.error(`[FCM SUBSCRIBE REJECTED] Topic: chat_room_${chatIds[index]}:`, result.reason);
      }
    });
  } catch (error) {
    console.error('[HANDLE USER LOGIN ERROR]:', error);
    throw error;
  }
};

// ฟังก์ชัน: ยกเลิกการผูก FCM Token จาก Topic ทุกห้องแชท
export const handleUserLogout = async (userFcmToken: string, uid: string) => {
  try {
    const chatIds = await getUserChatIds(uid);

    if (chatIds?.length) {
      await Promise.allSettled(
        chatIds.map((roomId) => {
          const messaging = getMessaging();
          console.log(`[FCM LOGOUT] UID: ${uid} | Token: ${userFcmToken} | Topic: chat_room_${roomId}`);
          return messaging.unsubscribeFromTopic(userFcmToken, `chat_room_${roomId}`);
        })
      );
    }
  } catch (error) {
    // 
  } finally {
    await deleteFCMToken(userFcmToken);
  }
};

// ฟังก์ชัน: ผูก Topic ห้องแชทใหม่กับทุกเครื่องของผู้ใช้
export const handleJoinChatroom = async (uid: string, chatId: string) => {
  const tokens = await getFCMTokens(uid);
  
  if (!tokens.length) {
    console.log(`[NOT TOKEN] UID: ${uid}`);
    return;
  }

  await Promise.allSettled(
    tokens.map((token) => {
      const messaging = getMessaging();
      console.log(`[FCM JOIN] UID: ${uid} | Token: ${token} | Topic: chat_room_${chatId}`);

      return messaging.subscribeToTopic(token, `chat_room_${chatId}`);
    })
  );
};

// ฟังก์ชัน: ถอด Topic ห้องแชทออกจากทุกเครื่องของผู้ใช้
export const handleLeaveChatroom = async (uid: string, chatId: string) => {
  const tokens = await getFCMTokens(uid);
  
  if (!tokens.length) {
    console.log(`[NOT TOKEN] UID: ${uid}`);
    return;
  }

  await Promise.allSettled(
    tokens.map((token) => {
      const messaging = getMessaging();
      console.log(`[FCM LEAVE] UID: ${uid} | Token: ${token} | Topic: chat_room_${chatId}`);

      return messaging.unsubscribeFromTopic(token, `chat_room_${chatId}`);
    })
  );
};

// ฟังก์ชัน: ถอด Topic ห้องแชทออกจาก Token ทั้งหมดที่ส่งมา (รองรับสูงสุดครั้งละ 1,000 เครื่อง)
export const handleRemoveAllFromChatroom = async (tokens: string[], chatId: string) => {
  if (!tokens.length) return;

  const messaging = getMessaging();
  const topic = `chat_room_${chatId}`;
  const chunkSize = 1000;

  for (let i = 0; i < tokens.length; i += chunkSize) {
    const chunk = tokens.slice(i, i + chunkSize);
    await messaging.unsubscribeFromTopic(chunk, topic);
  }
  
  console.log(`[FCM MASS LEAVE] Removed ${tokens.length} tokens from Topic: ${topic}`);
};
