import { Router } from "express";
import { handleChatNotificationRequest, handleSendMessageRequest } from "../controllers/message.controller";

const router = Router();

router.post("/:chatId/notification", handleChatNotificationRequest);
router.post("/:chatId", handleSendMessageRequest);

export default router;

