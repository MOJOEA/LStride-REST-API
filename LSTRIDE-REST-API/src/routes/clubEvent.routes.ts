import { Router } from "express";
import {
  getClubActivitiesController,
  createClubActivityController,
  updateClubActivityController,
  deleteClubActivityController
} from "../controllers/clubEvent.controller";

const router = Router();

router.get(
  "/:cid",
  getClubActivitiesController
);

router.post(
  "/:cid",
  createClubActivityController
);

router.put(
  "/:ceid",
  updateClubActivityController
);

router.delete(
  "/:ceid",
  deleteClubActivityController
);

export default router;