# Body Progress API

Base URL: `http://localhost:3000` · ทุกเส้นทางต้องใช้ `Authorization: Bearer <token>` · รูปใช้ `multipart/form-data`.

| Method | Path ที่เรียก | ใช้ทำอะไร | Query / Path | Body | สำเร็จ |
|---|---|---|---|---|---|
| `GET` | `/api/bodyprogress/:date` | อ่าน progress ตามวันที่/ช่วงวันที่ | `date` ใน path | ไม่มี | `200` `{ "data": [...] }` |
| `POST` | `/api/bodyprogress/:date` | สร้าง progress | `date` ใน path | multipart: `weight`, `height`, `recordedAt`, file `photo` | `201` `{ "data": <record> }` |
| `PUT` | `/api/bodyprogress/:bid` | แก้ progress | `bid` = record ID | multipart: `weight`, `height`, `recordedAt`, file `photo` | `200` `{ "message":"Body progress updated successfully" }` |
| `DELETE` | `/api/bodyprogress/:bid` | ลบ progress ของผู้ใช้ปัจจุบัน | `bid` = record ID | ไม่มี | `200` `{ "message":"Body progress deleted successfully" }` |

ตัวอย่างเต็ม: `GET http://localhost:3000/api/bodyprogress/2026-11` (ใช้รูปแบบวันที่ที่ service รองรับ). ค่าส่วนสูง/น้ำหนักถูกแปลงจาก multipart string เป็น number; ใน PUT ส่งเฉพาะค่าที่ต้องการเปลี่ยน. ไฟล์ภาพต้องส่งใน field `photo`.

## Request และ Success response

`GET /api/bodyprogress/:date` และ `DELETE /api/bodyprogress/:bid` ไม่มี request body; GET ตอบ (`200`) `{"data":[{"id":"..."}]}` และ DELETE ตอบ (`200`) `{"message":"Body progress deleted successfully"}`.

`POST /api/bodyprogress/:date` — Request (`multipart/form-data`): `weight`, `height`, `recordedAt`, file `photo`; Success response (`201`): `{"data":{"id":"..."}}`

`PUT /api/bodyprogress/:bid` — Request (`multipart/form-data`): ส่ง field ที่แก้ `weight`, `height`, `recordedAt`, file `photo`; Success response (`200`): `{"message":"Body progress updated successfully"}`

## ตัวอย่าง GET

Request: `GET http://localhost:3000/api/bodyprogress/2026-12`; Body: ไม่มี

Success response (`200`):

```json
{"data":[{"id":"progress-id","userId":"user-id","weight":68.5,"height":172,"photo":null,"recordedAt":"2026-12-21T00:00:00.000Z"}]}
```

## ตัวอย่าง Postman: สร้าง progress

Method/URL: `POST http://localhost:3000/api/bodyprogress/2026-12`; Authorization: Bearer token; Body: `form-data`

| Key | Type | Value ตัวอย่าง |
|---|---|---|
| `weight` | Text | `68.5` |
| `height` | Text | `172` |
| `recordedAt` | Text | `2026-12-21` |
| `photo` | File | เลือกรูปภาพ |

Success response (`201`):

```json
{"data":{"id":"progress-id"}}
```

## ตัวอย่าง Postman: แก้ progress

Method/URL: `PUT http://localhost:3000/api/bodyprogress/<progress-id>`; Authorization: Bearer token; Body: `form-data` ส่งเฉพาะ field ที่ต้องการแก้

Success response (`200`):

```json
{"message":"Body progress updated successfully"}
```
