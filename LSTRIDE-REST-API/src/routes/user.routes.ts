import { Router } from "express";

import { uploadProfileImage } from "../middleware/upload_profile.middleware";
import { getUsersController, getUserByIdController } from "../controllers/user.controller";
import { updateProfileController } from "../controllers/user.controller";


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

export default router;
