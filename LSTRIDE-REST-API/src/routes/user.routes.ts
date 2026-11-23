import { Router } from "express";

import { uploadProfileImage } from "../middleware/upload_profile.middleware";
import { getMeController, getUsersController, getUserByIdController } from "../controllers/user.controller";
import { updateProfileController } from "../controllers/user.controller";


const router = Router();

router.get(
    "/me", 
    getMeController
);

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