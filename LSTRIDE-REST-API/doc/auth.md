# Auth API

Base URL ตัวอย่าง: `http://localhost:3000`. ส่ง JSON ด้วย `Content-Type: application/json`.

| Method | Path ที่เรียก | ใช้ทำอะไร | Body | สำเร็จ |
|---|---|---|---|---|
| `POST` | `/api/auth/register` | สมัครสมาชิก | `{ "name":"ชื่อ", "gender":"...", "email":"user@example.com", "password":"อย่างน้อย 8 ตัว" }` | `201` `{ "data": <user> }` |
| `POST` | `/api/auth/login` | เข้าระบบด้วยอีเมล | `{ "email":"user@example.com", "password":"...", "fcmtoken":"..." }` | `200` `{ "data": { ...user, "customtoken":"..." } }` |
| `POST` | `/api/auth/google` | เข้าระบบด้วย Google | `{ "idToken":"<Google ID token>", "fcmtoken":"..." }` | `200` `{ "data": <user> }` |
| `POST` | `/api/auth/logout` | ออกจากระบบ | `{ "fcmtoken":"..." }` (ส่งได้) | `200` `{ "message":"Logged out successfully" }` |

สามเส้นทางแรกไม่ต้องใช้ token; `/logout` ต้องมี `Authorization: Bearer <token>`. `fcmtoken` ต้องมีใน request ของ login และ Google login ตาม schema ปัจจุบัน. Register email ซ้ำ `409`; credential ผิด `401`; Google token ไม่ถูกต้อง `401`; account ไม่ active `403`. Email login ส่ง Firebase `customtoken`; Google login ส่ง access token ที่ได้จาก auth service.
