
import { Request, Response } from "express";
import { register, login, loginWithGoogle } from "../services/auth.service";
import { registerSchema, loginSchema, googleLoginSchema } from "../../data/Validation/auth/auth.validation";
import { handleAuthError } from "../Error/auth.error";

import { createFirebaseCustomToken } from "../utils/firebase/customToken";
import { handleUserLogin, handleUserLogout } from "../utils/firebase/subscribeFromTopic";

// สมัครสมาชิก
export const registerController = async (req: Request, res: Response) => {
  try {
    const data = registerSchema.parse(req.body);
    const result = await register(data.name, data.gender, data.email, data.password);
    const customToken = await createFirebaseCustomToken(result);

    return res.status(201).json({ data: { ...result, customtoken: customToken } });
  } catch (error) {
    return handleAuthError(res, error, "register");
  }
};

// ฟังก์ชัน: เข้าสู่ระบบด้วยอีเมล (ปรับความเร็วสูงสุด)
export const loginController = async (req: Request, res: Response) => {
  try {
    const data = loginSchema.parse(req.body);
    const result = await login(data.email, data.password);

    const [customToken] = await Promise.all([
      createFirebaseCustomToken(result),
      data.fcmtoken ? handleUserLogin(data.fcmtoken, result.id).catch((err) => console.error("[FCM Login Error]:", err)) : Promise.resolve()
    ]);
    return res.status(200).json({ data: { ...result, customtoken: customToken }});
  } catch (error) {
    return handleAuthError(res, error, "login");
  }
};


// ฟังก์ชัน: ควบคุมการเข้าสู่ระบบด้วย Google
export const googleLoginController = async (req: Request, res: Response) => {
  try {
    const data = googleLoginSchema.parse(req.body);
    const result = await loginWithGoogle(data.idToken);
    const [customToken] = await Promise.all([
      createFirebaseCustomToken(result),
      data.fcmtoken ? handleUserLogin(data.fcmtoken, result.id).catch((err) => console.error("[FCM Login Error]:", err)) : Promise.resolve()
    ]);
    return res.status(200).json({ data: { ...result, customtoken: customToken } });
  } catch (error) {
    return handleAuthError(res, error, "googleLogin");
  }
};

// ฟังก์ชัน: ออกจากระบบ (ปรับความเร็วสูงสุด)
export const logoutController = async (req: Request, res: Response) => {
  try {
    const uid = req.user!.id;
    const { fcmtoken } = req.body;

    if (fcmtoken) {
        handleUserLogout(fcmtoken, uid).catch((err) => {
        console.error("[FCM Logout Error]:", err);
      });
    }

    return res.status(200).json({ message: "Logged out successfully" });
  } catch (error) {
    return handleAuthError(res, error, "logout");
  }
};
