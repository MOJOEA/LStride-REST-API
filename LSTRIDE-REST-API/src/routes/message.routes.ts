import { Router } from "express";
import { handleSendMessageRequest } from "../controllers/message.controller";

const router = Router();

router.post(
    "/:chatId",
    handleSendMessageRequest
);

export default router;