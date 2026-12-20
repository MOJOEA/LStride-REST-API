# Workout Template API

Base URL: `http://localhost:3000` · ทุกเส้นทางต้องใช้ Bearer token.

| Method | Path ที่เรียก | ใช้ทำอะไร | Query / Path | Body | สำเร็จ |
|---|---|---|---|---|---|
| `GET` | `/api/workout-templates` | ค้นหา template ที่มองเห็นได้ | `limit` default 20 (1–100), `me=true`, `following=true` | ไม่มี | `200` `{ "data": [...] }` |
| `GET` | `/api/workout-templates/:templateId` | ดู template และท่าฝึก | `templateId` | ไม่มี | `200` `{ "data": { "template":..., "exercise":[...] } }` |
| `POST` | `/api/workout-templates` | สร้าง template | ไม่มี | JSON `{ "name":"...", "description":"...", "visibility":"PUBLIC" }` | `201` `{ "data": <template> }` |
| `PUT` | `/api/workout-templates/:id` | แก้ template ของเจ้าของ | `id` = template ID | JSON ต้องมี `name`, `description`, `visibility` | `200` `{ "message":"Workout template updated successfully" }` |
| `DELETE` | `/api/workout-templates/:id` | ลบ template ของเจ้าของ | `id` = template ID | ไม่มี | `200` `{ "message":"Workout template deleted successfully" }` |

ตัวอย่างเต็ม: `GET http://localhost:3000/api/workout-templates?following=true&limit=20`. GET ทั้งสองเส้นทางใช้ status `200` และครอบผลลัพธ์ด้วย `data`; รายการส่ง array ส่วนการอ่านตาม ID ส่ง object ที่มี `template` และ `exercise`. ห้ามตั้ง `me=true` และ `following=true` พร้อมกัน (`400`). สร้างไม่ส่ง visibility จะใช้ PUBLIC; แก้ไข/ลบได้เฉพาะเจ้าของ.

## Request และ Success response

`GET /api/workout-templates?limit=20` — Request ไม่มี body; Success response (`200`): `{"data":[{"id":"...","name":"..."}]}`

`GET /api/workout-templates/:templateId` — Request ไม่มี body; Success response (`200`): `{"data":{"template":{"id":"..."},"exercise":[]}}`

`POST /api/workout-templates` — Request (`application/json`): `{"name":"โปรแกรมฝึก","description":"...","visibility":"PUBLIC"}`; Success response (`201`): `{"data":{"id":"..."}}`

`PUT /api/workout-templates/:id` — Request (`application/json`): `{"name":"โปรแกรมฝึก","description":"...","visibility":"PUBLIC"}`; Success response (`200`): `{"message":"Workout template updated successfully"}`

`DELETE /api/workout-templates/:id` — Request ไม่มี body; Success response (`200`): `{"message":"Workout template deleted successfully"}`

## ตัวอย่าง Postman: สร้าง template

Method/URL: `POST http://localhost:3000/api/workout-templates`; Authorization: Bearer token; Body (`application/json`):

```json
{"name":"เริ่มต้นออกกำลังกาย","description":"ฝึกทั้งตัว 3 วันต่อสัปดาห์","visibility":"PUBLIC"}
```

Success response (`201`):

```json
{"data":{"id":"template-id","name":"เริ่มต้นออกกำลังกาย","description":"ฝึกทั้งตัว 3 วันต่อสัปดาห์","visibility":"PUBLIC"}}
```

GET รายการใช้ query ได้; GET ตาม ID และ DELETE ไม่มี body. PUT ใช้ JSON fields `name`, `description`, `visibility` และตอบ `{"message":"Workout template updated successfully"}`.

## ตัวอย่าง GET templates

Request: `GET http://localhost:3000/api/workout-templates?limit=20&following=true`; Authorization: Bearer token; Body: ไม่มี

Success response (`200`):

```json
{"data":[{"id":"template-id","name":"เริ่มต้นออกกำลังกาย","description":"ฝึกทั้งตัว","visibility":"PUBLIC"}]}
```

## ตัวอย่าง GET template ตาม ID

Request: `GET http://localhost:3000/api/workout-templates/<template-id>`; Authorization: Bearer token; Body: ไม่มี

Success response (`200`):

```json
{"data":{"template":{"id":"template-id","name":"เริ่มต้นออกกำลังกาย","visibility":"PUBLIC"},"exercise":[]}}
```
