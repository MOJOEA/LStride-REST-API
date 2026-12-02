# Exercise API

Base URL: `http://localhost:3000` · ทุกเส้นทางต้องใช้ Bearer token.

| Method | Path ที่เรียก | ใช้ทำอะไร | Query / Path | Body | สำเร็จ |
|---|---|---|---|---|---|
| `GET` | `/api/exercises` | ค้นหาท่า | `name`, `equipment`, `level`, `category`, `muscle`, `limit` | ไม่มี | `200` `{ "data": [...] }` |
| `GET` | `/api/exercises/:id` | ดูท่าตาม ID | `id` | ไม่มี | `200` `{ "data": <exercise> }` |
| `POST` | `/api/exercises` | เพิ่มท่า (admin route) | ไม่มี | JSON fields: `name`, `force`, `level`, `mechanic`, `equipment`, `primaryMuscles[]`, `secondaryMuscles[]`, `instructions[]`, `category`, `images[]` | `201` `{ "data": <exercise> }` |
| `PUT` | `/api/exercises/:id` | แก้ท่า | `id` | JSON ส่ง fields ที่แก้; array fields ต้องเป็น array | `200` `{ "message":"Exercise updated successfully" }` |
| `DELETE` | `/api/exercises/:id` | ลบท่า | `id` | ไม่มี | `200` `{ "message":"Exercise deleted successfully" }` |

ตัวอย่างเต็ม: `GET http://localhost:3000/api/exercises?name=squat&level=beginner&limit=20`. สร้าง/แก้ไขต้องส่งข้อมูล exercise ที่ถูกต้อง; แก้ไขต้องมีอย่างน้อยหนึ่ง field.
