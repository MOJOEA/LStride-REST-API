import { initializeApp, getApps, getApp } from 'firebase-admin/app';
import { getFirestore, FieldValue } from 'firebase-admin/firestore';

const app = getApps().length === 0 ? initializeApp() : getApp();
const db = getFirestore(app);

// ฟังก์ชัน: สร้างห้องแชทเดี่ยวหากยังไม่มี
export const createSingleChatroom = async (chatId: string, followerId: string, followingId: string) => {
  const chatRoomRef = db.collection("chats").doc(chatId);

  await db.runTransaction(async (transaction) => {
    const chatRoom = await transaction.get(chatRoomRef);

    if (chatRoom.exists) return;

    transaction.set(chatRoomRef, {
      participantIds: [followerId, followingId],
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp()
    });
  });
};

// ฟังก์ชัน: สร้างห้องแชทกลุ่มหากยังไม่มี
export const createGroupChatroom = async (chatId: string, ownerId: string) => {
  const chatRoomRef = db.collection("chats").doc(chatId);

  await db.runTransaction(async (transaction) => {
    const chatRoom = await transaction.get(chatRoomRef);

    if (chatRoom.exists) return;

    transaction.set(chatRoomRef, {
      participantIds: [ownerId],
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp()
    });
  });
};

// ฟังก์ชัน: เพิ่มสมาชิกเข้าห้องแชทหากยังไม่มี
export const addFirestoreChatroomMember = async (chatId: string, uid: string) => {
  const chatRoomRef = db.collection("chats").doc(chatId);

  try {
    await chatRoomRef.update({
      participantIds: FieldValue.arrayUnion(uid),
      updatedAt: FieldValue.serverTimestamp()
    });
  } catch (error: any) {
    if (error.code === 5) return;
    throw error;
  }
};

// ฟังก์ชัน: ลบสมาชิกออกจากห้องแชทหากมี
export const removeFirestoreChatroomMember = async (chatId: string, uid: string) => {
  const chatRoomRef = db.collection("chats").doc(chatId);

  try {
    await chatRoomRef.update({
      participantIds: FieldValue.arrayRemove(uid),
      updatedAt: FieldValue.serverTimestamp()
    });
  } catch (error: any) {
    if (error.code === 5) return;
    throw error;
  }
};

// ฟังก์ชัน: ลบห้องแชทออกจาก Firestore (ใช้ตอนลบคลับ)
export const deleteFirestoreChatroom = async (chatId: string) => {
  const chatRoomRef = db.collection("chats").doc(chatId);
  await chatRoomRef.delete();
};

export const saveChatMessage = async (
  chatId: string,
  senderId: string,
  senderName: string,
  senderAvatar: string = '',
  text: string = '',
  imageUrl: string | null = null
): Promise<string> => {
  const chatRef = db.collection('chats').doc(chatId);
  const newMessageRef = chatRef.collection('messages').doc();

  const trimmedImageUrl = imageUrl?.trim() || '';
  const hasImage = trimmedImageUrl !== '';
  const now = FieldValue.serverTimestamp();

  const messageData: Record<string, any> = {
    senderId,
    senderName,
    senderAvatar,
    type: hasImage ? 'img' : 'text',
    text: text || '',
    createdAt: now,
    ...(hasImage && { imageUrl: trimmedImageUrl }),
  };

  // สั่งเขียนข้อความและอัปเดตเวลาห้องแชทพร้อมกันแบบขนาน (เร็วกว่า Batch)
  await Promise.all([
    newMessageRef.set(messageData),
    chatRef.update({ updatedAt: now }),
  ]);

  return newMessageRef.id;
};
