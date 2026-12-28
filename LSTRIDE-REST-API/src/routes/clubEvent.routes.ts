import { Router } from "express";
import {
  getClubEventsController,
  createClubEventController,
  updateClubEventController,
  deleteClubEventController
} from "../controllers/clubEvent.controller";

const router = Router();

router.get("/:cid", getClubEventsController);
router.post("/:cid", createClubEventController);
router.put("/:ceid", updateClubEventController);
router.delete("/:ceid", deleteClubEventController);

export default router;
