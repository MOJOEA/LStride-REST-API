
import { Request, Response } from "express";
import { register, login, loginWithGoogle } from "../../services/auth/auth.service";
import { registerSchema, loginSchema, googleLoginSchema } from "../../Validation/auth/auth.validation";

// สมัครสมาชิก
export const registerController = async (req: Request, res: Response) => {
  try {
    const data = registerSchema.parse(req.body);
    const result = await register(data.name, data.gender, data.email, data.password);

    return res.status(201).json({ success: true, data: result });
  } catch (error: any) {
    return res.status(error.message === "EMAIL_ALREADY_EXISTS" ? 409 : 400).json({
      success: false,
      message: error.message === "EMAIL_ALREADY_EXISTS" ? "Email already exists" : error.message,
    });
  }
};

// เข้าสู่ระบบด้วยอีเมล
export const loginController = async (req: Request, res: Response) => {
  try {
    const data = loginSchema.parse(req.body);
    const result = await login(data.email, data.password);

    return res.status(200).json({ success: true, data: result });
  } catch (error: any) {
    const errors: Record<string, { status: number; message: string }> = {
      INVALID_CREDENTIALS: { status: 401, message: "Invalid email or password" },
      ACCOUNT_USES_GOOGLE: { status: 400, message: "This account uses Google login" },
      ACCOUNT_NOT_ACTIVE: { status: 403, message: "Account is not active" },
    };

    const response = errors[error.message] ?? { status: 400, message: error.message };
    return res.status(response.status).json({ success: false, message: response.message });
  }
};

// เข้าสู่ระบบด้วย Google
export const googleLoginController = async (req: Request, res: Response) => {
  try {
    const data = googleLoginSchema.parse(req.body);
    const result = await loginWithGoogle(data.idToken);

    return res.status(200).json({ success: true, data: result });
  } catch (error: any) {
    const errors: Record<string, { status: number; message: string }> = {
      INVALID_GOOGLE_TOKEN: { status: 401, message: "Invalid Google account" },
      GOOGLE_ACCOUNT_DATA_MISSING: { status: 401, message: "Invalid Google account" },
      GOOGLE_EMAIL_NOT_VERIFIED: { status: 401, message: "Invalid Google account" },
      EMAIL_ALREADY_REGISTERED: {
        status: 409,
        message: "Email already registered. Please login with your existing method.",
      },
      ACCOUNT_NOT_ACTIVE: { status: 403, message: "Account is not active" },
    };

    const response = errors[error.message] ?? { status: 400, message: error.message };
    return res.status(response.status).json({ success: false, message: response.message });
  }
};
