import { Router } from "express";
import { deleteNotificationController, getNotificationsController } from "../controllers/notification.controller";

const router = Router();

router.get("/", getNotificationsController);
router.delete("/:nid", deleteNotificationController);

export default router;
