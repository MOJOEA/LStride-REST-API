# Workout Template Detail API

Base URL: `http://localhost:3000` · ต้องใช้ Bearer token.

| Method | Path ที่เรียก | ใช้ทำอะไร | Query / Path | Body | สำเร็จ |
|---|---|---|---|---|---|
| `POST` | `/api/workout-template-details/:templateId` | เพิ่ม exercise ใน template | `templateId` | JSON `{ "exerciseId":"<exercise-id>" }` | `201` `{ "message":"Workout template detail created successfully" }` |
| `PUT` | `/api/workout-template-details/:detailId` | แก้ sets/reps/weight | `detailId` | JSON `{ "sets":3, "reps":10, "weight":20 }` (ทั้งสาม field จำเป็น) | `201` `{ "message":"Workout template detail updated successfully" }` |
| `DELETE` | `/api/workout-template-details/:detailId` | ลบ detail | `detailId` | ไม่มี | `200` `{ "message":"Workout template detail deleted successfully" }` |

ตัวอย่างเต็ม: `POST http://localhost:3000/api/workout-template-details/<template-id>` พร้อม body ที่มี exerciseId. ตอนสร้าง server กำหนด sets/reps/weight เป็น 0; เมื่อสำเร็จจะส่งกลับเฉพาะ message.

## Request และ Success response

`POST /api/workout-template-details/:templateId` — Request (`application/json`): `{"exerciseId":"<exercise-id>"}`; Success response (`201`): `{"message":"Workout template detail created successfully"}`

`PUT /api/workout-template-details/:detailId` — Request (`application/json`): `{"sets":3,"reps":10,"weight":20}`; Success response (`201`): `{"message":"Workout template detail updated successfully"}`

`DELETE /api/workout-template-details/:detailId` — Request ไม่มี body; Success response (`200`): `{"message":"Workout template detail deleted successfully"}`

## ตัวอย่าง Postman

`POST http://localhost:3000/api/workout-template-details/<template-id>` · Body (`application/json`):

```json
{"exerciseId":"<exercise-id>"}
```

Success response (`201`):

```json
{"message":"Workout template detail created successfully"}
```

PUT `/api/workout-template-details/<detail-id>` รับ JSON `{"sets":3,"reps":10,"weight":20}`; สำเร็จตอบ (`201`) `{"message":"Workout template detail updated successfully"}`. DELETE ไม่มี body.
