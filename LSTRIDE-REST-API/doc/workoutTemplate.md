# Workout Template API

Base URL: `http://localhost:3000` · ทุกเส้นทางต้องใช้ Bearer token.

| Method | Path ที่เรียก | ใช้ทำอะไร | Query / Path | Body | สำเร็จ |
|---|---|---|---|---|---|
| `GET` | `/api/workout-templates` | ค้นหา template ที่มองเห็นได้ | `limit` default 20 (1–100), `me=true`, `following=true` | ไม่มี | `201` `{ "data": [...] }` |
| `GET` | `/api/workout-templates/:templateId` | ดู template และท่าฝึก | `templateId` | ไม่มี | `200` `{ "data": { "template":..., "exercise":[...] } }` |
| `POST` | `/api/workout-templates` | สร้าง template | ไม่มี | JSON `{ "name":"...", "description":"...", "visibility":"PUBLIC" }` | `201` `{ "data": <template> }` |
| `PUT` | `/api/workout-templates/:id` | แก้ template ของเจ้าของ | `id` = template ID | JSON ต้องมี `name`, `description`, `visibility` | `200` `{ "data": <template> }` |
| `DELETE` | `/api/workout-templates/:id` | ลบ template ของเจ้าของ | `id` = template ID | ไม่มี | `201` `{ "data": { "message":"Workout template deleted successfully" } }` |

ตัวอย่างเต็ม: `GET http://localhost:3000/api/workout-templates?following=true&limit=20`. ห้ามตั้ง `me=true` และ `following=true` พร้อมกัน (`400`). สร้างไม่ส่ง visibility จะใช้ PUBLIC; แก้ไข/ลบได้เฉพาะเจ้าของ.
