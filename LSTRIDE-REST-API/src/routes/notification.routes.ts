import { Router } from "express";
import { getNotificationsController } from "../controllers/notification.controller";

const router = Router();

router.get(
    "/",
    getNotificationsController
);

export default router;