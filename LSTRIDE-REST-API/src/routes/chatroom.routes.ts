import { Router } from "express";
import { getChatroomsController } from "../controllers/chatroom.controller";

const router = Router();

router.get(
    "/",
    getChatroomsController
);

export default router;