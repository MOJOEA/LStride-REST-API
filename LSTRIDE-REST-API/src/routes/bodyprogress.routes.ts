import { Router } from "express";
import { uploadBodyImage } from "../middleware/upload_domain/upload_body.middleware";
import { getBodyProgressController } from "../controllers/bodyProgress.controller";
import { createBodyProgressController, updateBodyProgressController, deleteBodyProgressController  } from "../controllers/bodyProgress.controller";

const router = Router();

router.get(
    "/:date",
    getBodyProgressController
);

router.post(
  "/:date",
  uploadBodyImage.single("photo"),
  createBodyProgressController
);

router.put(
  "/:bid",
  uploadBodyImage.single("photo"),
  updateBodyProgressController
);

router.delete(
  "/:bid",
  deleteBodyProgressController
);

export default router;