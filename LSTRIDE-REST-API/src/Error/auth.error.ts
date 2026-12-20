import { Response } from "express";
import { getErrorMessage } from "../utils/errorMessage";

type AuthAction = "register" | "login" | "googleLogin" | "logout";

const authErrors: Partial<Record<AuthAction, Record<string, { status: number; message: string }>>> = {
  register: {
    EMAIL_ALREADY_EXISTS: { status: 409, message: "Email already exists" },
  },
  login: {
    INVALID_CREDENTIALS: { status: 401, message: "Invalid email or password" },
    ACCOUNT_USES_GOOGLE: { status: 400, message: "This account uses Google login" },
    ACCOUNT_NOT_ACTIVE: { status: 403, message: "Account is not active" },
  },
  googleLogin: {
    INVALID_GOOGLE_TOKEN: { status: 401, message: "Invalid Google account" },
    GOOGLE_ACCOUNT_DATA_MISSING: { status: 401, message: "Invalid Google account" },
    GOOGLE_EMAIL_NOT_VERIFIED: { status: 401, message: "Invalid Google account" },
    EMAIL_ALREADY_REGISTERED: {
      status: 409,
      message: "Email already registered. Please login with your existing method.",
    },
    ACCOUNT_NOT_ACTIVE: { status: 403, message: "Account is not active" },
  },
};

export const handleAuthError = (res: Response, error: unknown, action: AuthAction) => {
  if (action === "logout") {
    console.error("[Logout Controller Error]:", error);
    return res.status(500).json({ message: "Failed to logout" });
  }

  const message = getErrorMessage(error);
  const response = authErrors[action]?.[message];
  if (response) {
    return res.status(response.status).json({ message: response.message });
  }

  return res.status(400).json({ message });
};
