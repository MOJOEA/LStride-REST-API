import { Router } from "express";
import { authMiddleware } from "../middleware/auth.middleware";

import {
  registerController,
  loginController,
  googleLoginController,
  logoutController
} from "../controllers/auth/auth.controller";

const router = Router();

router.post("/register", registerController);
router.post("/login", loginController);
router.post("/google", googleLoginController);
router.post("/logout", authMiddleware, logoutController);

export default router;