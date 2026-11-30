# Workout Template Detail API

Base URL: `http://localhost:3000` · ต้องใช้ Bearer token.

| Method | Path ที่เรียก | ใช้ทำอะไร | Query / Path | Body | สำเร็จ |
|---|---|---|---|---|---|
| `POST` | `/api/workout-template-details/:templateId` | เพิ่ม exercise ใน template | `templateId` | JSON `{ "exerciseId":"<exercise-id>" }` | `201` `{ "data": <detail> }` |
| `PUT` | `/api/workout-template-details/:detailId` | แก้ sets/reps/weight | `detailId` | JSON `{ "sets":3, "reps":10, "weight":20 }` (ทั้งสาม field จำเป็น) | `201` `{ "data": <detail> }` |
| `DELETE` | `/api/workout-template-details/:detailId` | ลบ detail | `detailId` | ไม่มี | `201` `{ "data": { "message":"Workout template detail deleted successfully" } }` |

ตัวอย่างเต็ม: `POST http://localhost:3000/api/workout-template-details/<template-id>` พร้อม body ที่มี exerciseId. ตอนสร้าง server กำหนด sets/reps/weight เป็น 0. รายละเอียดตอบกลับมี `exerciseName` และ `images`.
