import { Request, Response } from "express";
import { saveChatMessage } from "../utils/firebase/managefirestore";
import { sendChatNotification } from "../utils/firebase/notification";
import { getMe } from "../services/user.service";
import { getUserChatIds, updateChatroomLastMessage } from "../services/chatroom.service";
import { getErrorMessage } from "../utils/errorMessage";

export const handleSendMessageRequest = async (req: Request, res: Response) => {
  const { text, imageUrl } = req.body;
  const { chatId } = req.params;
  const userId = req.user?.id;

  // 1. เช็กข้อมูลเบื้องต้นก่อนยิง Database (Fail Fast - เร็วที่สุด)
  if (!chatId || !userId) {
    return res.status(400).json({
      message: "ข้อมูลห้องแชทหรือผู้ใช้งานไม่ถูกต้อง",
    });
  }

  if (!text?.trim() && !imageUrl?.trim()) {
    return res.status(400).json({
      message: "กรุณาระบุข้อความหรือรูปภาพ",
    });
  }

  try {
    // 2. ดึงข้อมูลโปรไฟล์ผู้ส่ง
    const user = await getMe(userId);
    if (!user) {
      return res.status(404).json({
        message: "ไม่พบข้อมูลผู้ใช้งาน",
      });
    }

    const senderId = user.id;
    const senderName = user.name;
    const senderAvatar = user.profileImage || "";

    // 3. บันทึกข้อความลง Firestore ก่อนอัปเดตข้อความล่าสุดในห้อง
    await saveChatMessage(
      chatId as string,
      senderId,
      senderName,
      senderAvatar,
      text || "",
      imageUrl || null
    );

    await updateChatroomLastMessage(
      chatId as string,
      text?.trim() || "ส่งรูปภาพ"
    );

    // 4. ยิงแจ้งเตือนแบบไม่ต้องรอ (Fire-and-Forget) ลดเวลาโหลดฝั่งแอปได้ 100-300ms
    const notificationText = imageUrl && !text ? "ส่งรูปภาพ" : text;
    sendChatNotification(chatId as string, senderId, senderName, notificationText).catch(
      (fcmError) => {
        console.error("บันทึกแชทสำเร็จ แต่ยิงแจ้งเตือนไม่ผ่าน:", fcmError);
      }
    );

    // 5. ตอบกลับเมื่อบันทึกข้อความและอัปเดต lastMessage สำเร็จแล้ว
    return res.status(200).json({ message: "Message sent successfully" });
  } catch (error) {
    console.error("ส่งข้อความไม่สำเร็จ:", error);
    return res.status(500).json({
      message: getErrorMessage(error) || "เกิดข้อผิดพลาดภายในเซิร์ฟเวอร์",
    });
  }
};

export const handleChatNotificationRequest = async (req: Request, res: Response) => {
  const { text } = req.body;
  const { chatId } = req.params;
  const userId = req.user?.id;

  if (!chatId || !userId) {
    return res.status(400).json({ message: "ข้อมูลห้องแชทหรือผู้ใช้งานไม่ถูกต้อง" });
  }
  if (typeof text !== "string" || !text.trim()) {
    return res.status(400).json({ message: "กรุณาระบุข้อความ" });
  }

  try {
    const memberChatIds = await getUserChatIds(userId);
    if (!memberChatIds.includes(chatId as string)) {
      return res.status(403).json({ message: "คุณไม่ได้เป็นสมาชิกของห้องแชทนี้" });
    }

    const user = await getMe(userId);
    if (!user) {
      return res.status(404).json({ message: "ไม่พบข้อมูลผู้ใช้งาน" });
    }

    await updateChatroomLastMessage(chatId as string, text.trim());
    const notificationId = await sendChatNotification(chatId as string, user.id, user.name, text.trim());
    if (!notificationId) {
      return res.status(502).json({ message: "ข้อความบันทึกแล้ว แต่ส่งแจ้งเตือนไม่สำเร็จ" });
    }
    return res.status(200).json({ message: "Chat notification sent successfully" });
  } catch (error) {
    console.error("ส่งแจ้งเตือนแชทไม่สำเร็จ:", error);
    return res.status(500).json({ message: getErrorMessage(error) || "เกิดข้อผิดพลาดภายในเซิร์ฟเวอร์" });
  }
};


