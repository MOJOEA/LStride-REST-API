import { OAuth2Client } from "google-auth-library";
import { prisma } from "../../lib/prisma";
import { hashPassword, comparePassword } from "../../utils/password";
import { generateAccessToken } from "../../utils/jwt";

const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// ฟังก์ชัน: สร้างข้อมูล Response สำหรับเข้าสู่ระบบ
const createAuthResponse = (user: any, includeGender = false) => ({
  user: {
    id: user.id,
    name: user.name,
    ...(includeGender && { gender: user.gender }),
    email: user.email,
    profileImage: user.profileImage,
    role: user.role,
  },
  accessToken: generateAccessToken(user.id),
});

// ฟังก์ชัน: สมัครสมาชิกด้วยอีเมลและรหัสผ่าน
export const register = async (name: string, gender: string, email: string, password: string) => {
  if (await prisma.user.findUnique({ where: { email } })) throw new Error("EMAIL_ALREADY_EXISTS");

  const user = await prisma.user.create({
    data: { name, gender, email, password: await hashPassword(password) },
  });

  return createAuthResponse(user, true);
};

// ฟังก์ชัน: เข้าสู่ระบบด้วยอีเมลและรหัสผ่าน
export const login = async (email: string, password: string) => {
  const user = await prisma.user.findUnique({ where: { email } });

  if (!user) throw new Error("INVALID_CREDENTIALS");
  if (!user.password) throw new Error("ACCOUNT_USES_GOOGLE");
  if (!(await comparePassword(password, user.password))) throw new Error("INVALID_CREDENTIALS");
  if (user.status !== "ACTIVE") throw new Error("ACCOUNT_NOT_ACTIVE");

  return createAuthResponse(user);
};

// ฟังก์ชัน: เข้าสู่ระบบด้วยบัญชี Google
export const loginWithGoogle = async (idToken: string) => {
  const clientId = process.env.GOOGLE_CLIENT_ID;
  if (!clientId) throw new Error("GOOGLE_CLIENT_ID_NOT_CONFIGURED");

  const ticket = await googleClient.verifyIdToken({ idToken, audience: clientId });
  const payload = ticket.getPayload();
  if (!payload) throw new Error("INVALID_GOOGLE_TOKEN");

  const { sub: googleId, email } = payload;
  if (!googleId || !email) throw new Error("GOOGLE_ACCOUNT_DATA_MISSING");
  if (!payload.email_verified) throw new Error("GOOGLE_EMAIL_NOT_VERIFIED");

  const existingAccount = await prisma.account.findUnique({
    where: { provider_providerAccountId: { provider: "GOOGLE", providerAccountId: googleId } },
    include: { user: true },
  });

  if (existingAccount) {
    const user = existingAccount.user;
    if (user.status !== "ACTIVE") throw new Error("ACCOUNT_NOT_ACTIVE");
    return createAuthResponse(user);
  }

  if (await prisma.user.findUnique({ where: { email } })) throw new Error("EMAIL_ALREADY_REGISTERED");

  const user = await prisma.user.create({
    data: {
      name: payload.name ?? "Google User",
      email,
      profileImage: payload.picture ?? null,
      accounts: {
        create: { type: "oauth", provider: "GOOGLE", providerAccountId: googleId },
      },
    },
  });

  return createAuthResponse(user);
};