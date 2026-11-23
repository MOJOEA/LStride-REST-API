import { getAuth } from 'firebase-admin/auth';

// ฟังก์ชัน: สร้าง Firebase Custom Token
export const createFirebaseCustomToken = async (data: any) => {
  const myLegacyUid = data.user.id;
    const additionalClaims = {
      name: data.user.name,
      email: data.user.email,
      profileImage: data.user.profileImage,
      role: data.user.role,
    };
  const customToken = await getAuth().createCustomToken( myLegacyUid, additionalClaims);
  return customToken;
};