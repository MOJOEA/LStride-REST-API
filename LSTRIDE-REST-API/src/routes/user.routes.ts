import { Router } from "express";

import { uploadProfileImage } from "../middleware/upload_domain/upload_profile.middleware";
import { getUsersController, getUserByIdController } from "../controllers/user.controller";
import { updateProfileController, updateUserStatusController } from "../controllers/user.controller";
import { requireAdmin } from "../middleware/requireAdmin.middleware";


const router = Router();

router.get(
    "/", 
    getUsersController
);

router.get(
    "/:uid", 
    getUserByIdController
);

router.put(
    "/:uid",
    uploadProfileImage.single("profileImage"),
    updateProfileController
);

router.patch(
    "/:uid/status",
    requireAdmin,
    updateUserStatusController
);

export default router;
