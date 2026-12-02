# Activity History API

Base URL ตัวอย่าง: `http://localhost:3000` · ต้องใช้ Bearer token

| Method | Path ที่เรียก | ใช้ทำอะไร | Query / Path | Body | สำเร็จ |
|---|---|---|---|---|---|
| `POST` | `/api/activity-history` | บันทึก activity หลายรายการของผู้ใช้ปัจจุบัน | ไม่มี | JSON array: `[{"exerciseId":"<id>","sets":3,"reps":10,"weight":20}]` | `201` `{ "message": "Activity histories created successfully" }` |

ตัวอย่างเต็ม: `POST http://localhost:3000/api/activity-history` พร้อม `Authorization: Bearer <token>` และ `Content-Type: application/json`.

`exerciseId` ต้องเป็น string ไม่ว่าง; `sets`/`reps` เป็นจำนวนเต็มมากกว่า 0; `weight` เป็นเลขตั้งแต่ 0 ขึ้นไปหรือ `null`. Body ต้องเป็น array ที่ไม่ว่าง. Error: `400` body ไม่ถูกต้อง, `401` token ไม่ถูกต้อง/หมดอายุ, `500` บันทึกไม่สำเร็จ.
