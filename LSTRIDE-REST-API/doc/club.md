# Club API

Base URL: `http://localhost:3000` · ทุกเส้นทางต้องใช้ Bearer token.

| Method | Path ที่เรียก | ใช้ทำอะไร | Query / Path | Body | สำเร็จ |
|---|---|---|---|---|---|
| `GET` | `/api/clubs` | ค้นหารายการ club; ตั้ง `me=true` เพื่อดูเฉพาะคลับที่เราเป็นสมาชิก | `limit` default 10 (1–100), `start` default 0, `name`, `me` (`true`/`false`, default `false`) | ไม่มี | `200` `{ "data": [...] }` |
| `GET` | `/api/clubs/:clubId` | ดู club ตาม ID | `clubId` | ไม่มี | `200` `{ "data": <club> }` |
| `POST` | `/api/clubs` | สร้าง club | ไม่มี | multipart: `name` (จำเป็น), `description`, `joinPolicy`, files `profileImage`, `bannerImage` | `201` `{ "data": <club> }` |
| `PUT` | `/api/clubs/:clubId` | แก้ club | `clubId` | multipart ต้องมี keys `name`, `description`, `joinPolicy`, `profileImage`, `bannerImage`; ไฟล์แนบได้ field ละ 1 | `200` `{ "message":"Club updated successfully" }` |
| `DELETE` | `/api/clubs/:clubId` | ลบ club | `clubId` | ไม่มี | `200` `{ "message":"Club deleted successfully" }` |

ตัวอย่างเต็ม: `GET http://localhost:3000/api/clubs?name=Bangkok&me=true&limit=10&start=0` (ต้องแนบ token; ส่ง `me=true` เพื่อกรองเป็นสมาชิก รวมถึง owner). เมื่อ `me=false` หรือไม่ส่ง `me` จะได้รายการคลับทั่วไป; ใช้ `name` ร่วมกับ `me` ได้. รูปต้องเป็น image ไม่เกิน 5 MB ต่อไฟล์. ตอนแก้ไขส่ง path รูปเดิมเป็นค่า field หากไม่อัปโหลดรูปใหม่.

## Request และ Success response

`GET /api/clubs?name=Bangkok&me=true&limit=10&start=0` — Request ไม่มี body; Success response (`200`): `{"data":[{"id":"..."}]}`

`GET /api/clubs/:clubId` — Request ไม่มี body; Success response (`200`): `{"data":{"id":"..."}}`

`POST /api/clubs` — Request (`multipart/form-data`): `name`, `description`, `joinPolicy`, files `profileImage` และ `bannerImage`; Success response (`201`): `{"data":{"id":"..."}}`

`PUT /api/clubs/:clubId` — Request (`multipart/form-data`): fields `name`, `description`, `joinPolicy`, `profileImage`, `bannerImage`; Success response (`200`): `{"message":"Club updated successfully"}`

`DELETE /api/clubs/:clubId` — Request ไม่มี body; Success response (`200`): `{"message":"Club deleted successfully"}`
