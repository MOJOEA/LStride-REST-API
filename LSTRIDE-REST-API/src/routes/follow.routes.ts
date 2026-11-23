import { Router } from "express";
import { followUserController, unfollowUserController } from "../controllers/follow.controller";
import { getFollowersController, getFollowingController } from "../controllers/follow.controller";

const router = Router();

router.post(
    "/:uid",
    followUserController
);

router.delete(
    "/:uid",
    unfollowUserController
);

router.get(
    "/following/:uid",
    getFollowingController
);

router.get(
    "/follower/:uid",
    getFollowersController
);

export default router;