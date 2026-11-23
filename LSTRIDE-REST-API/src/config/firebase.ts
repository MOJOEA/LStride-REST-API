import { initializeApp, cert, getApps, getApp } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import * as dotenv from 'dotenv';

dotenv.config();

const projectId = process.env.FIREBASE_PROJECT_ID;
const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n');

if (!projectId || !clientEmail || !privateKey) {
  console.error('ตั้งค่า Firebase Environment ใน .env ไม่ครบถ้วน');
  process.exit(1);
}

const firebaseConfig = {
  credential: cert({
    projectId,
    clientEmail,
    privateKey,
  }),
};

export const firebaseAdmin = getApps().length === 0 
  ? initializeApp(firebaseConfig)
  : getApp();

export const db = getFirestore(firebaseAdmin, projectId);
