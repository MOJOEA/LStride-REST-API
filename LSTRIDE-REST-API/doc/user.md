# User API

Base URL: `http://localhost:3000` · ทุกเส้นทางต้องใช้ Bearer token.

| Method | Path ที่เรียก | ใช้ทำอะไร | Query / Path | Body | สำเร็จ |
|---|---|---|---|---|---|
| `GET` | `/api/users` | ค้นหารายชื่อผู้ใช้ | `limit` default 20 (1–100), `start` default 0, `name`, `email`, `status` | ไม่มี | `200` `{ "data": [...] }` |
| `GET` | `/api/users/:uid` | ดูโปรไฟล์ | `uid` = user ID | ไม่มี | `200` `{ "data": <user> }` |
| `PUT` | `/api/users/:uid` | แก้โปรไฟล์/รหัสผ่าน | `uid` = user ID | multipart: `currentPassword` (จำเป็น), `newPassword`, `name`, `gender`, `bio`, file `profileImage` | `200` `{ "message":"Profile updated successfully" }` |

ตัวอย่างเต็ม: `GET http://localhost:3000/api/users?name=Ann&limit=20&start=0`. `name`/`email` ค้นหาแบบไม่แยกตัวพิมพ์; status ไม่ถูกต้อง `400`. การแก้โปรไฟล์ต้องยืนยันรหัสผ่านปัจจุบัน; รูปส่งใน field `profileImage`.
