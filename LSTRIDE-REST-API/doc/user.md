# User API

Base URL: `http://localhost:3000` · ทุกเส้นทางต้องใช้ Bearer token.

| Method | Path ที่เรียก | ใช้ทำอะไร | Query / Path | Body | สำเร็จ |
|---|---|---|---|---|---|
| `GET` | `/api/users` | ค้นหารายชื่อผู้ใช้ | `limit` default 20 (1–100), `start` default 0, `name`, `email`, `status` | ไม่มี | `200` `{ "data": [...] }` |
| `GET` | `/api/users/:uid` | ดูโปรไฟล์ | `uid` = user ID | ไม่มี | `200` `{ "data": <user> }` |
| `PUT` | `/api/users/:uid` | แก้โปรไฟล์/รหัสผ่าน | `uid` = user ID | multipart: `currentPassword` (จำเป็น), `newPassword`, `name`, `gender`, `bio`, file `profileImage` | `200` `{ "message":"Profile updated successfully" }` |
| `PATCH` | `/api/users/:uid/status` | เปลี่ยนสถานะผู้ใช้ (admin เท่านั้น) | `uid` = user ID | `{ "status":"ACTIVE" }` หรือ `{ "status":"SUSPENDED" }` | `200` `{ "message":"User status updated successfully" }` |

ตัวอย่างเต็ม: `GET http://localhost:3000/api/users?name=Ann&limit=20&start=0`. `name`/`email` ค้นหาแบบไม่แยกตัวพิมพ์; status ไม่ถูกต้อง `400`. การแก้โปรไฟล์ต้องยืนยันรหัสผ่านปัจจุบัน; รูปส่งใน field `profileImage`.

## Request และ Success response

`GET /api/users?name=Ann&limit=20&start=0` — Request ไม่มี body; Success response (`200`): `{"data":[{"id":"...","name":"..."}]}`

`GET /api/users/:uid` — Request ไม่มี body; Success response (`200`): `{"data":{"id":"...","name":"..."}}`

`PUT /api/users/:uid` — Request (`multipart/form-data`): `currentPassword` (จำเป็น), `newPassword`, `name`, `gender`, `bio`, file `profileImage`; Success response (`200`): `{"message":"Profile updated successfully"}`

`PATCH /api/users/:uid/status` — Request (`application/json`): `{"status":"ACTIVE"}` หรือ `{"status":"SUSPENDED"}`; admin เท่านั้น; Success response (`200`): `{"message":"User status updated successfully"}`

## ตัวอย่าง Postman: เปลี่ยนสถานะ

Method/URL: `PATCH http://localhost:3000/api/users/<user-id>/status`; Authorization: Bearer token admin; Body (`application/json`):

```json
{"status":"SUSPENDED"}
```

Success response (`200`):

```json
{"message":"User status updated successfully"}
```

อ่าน users/profile ใช้ GET และไม่มี body. แก้โปรไฟล์ใช้ PUT `form-data` โดยต้องส่ง `currentPassword` และแนบ `profileImage` เป็น File หากต้องการเปลี่ยนรูป.

## ตัวอย่าง GET users

Request: `GET http://localhost:3000/api/users?name=Ann&limit=20&start=0`; Authorization: Bearer token; Body: ไม่มี

Success response (`200`):

```json
{"data":[{"id":"user-id","name":"Ann","email":"ann@example.com","profileImage":null,"role":"USER"}]}
```

## ตัวอย่าง GET user ตาม ID

Request: `GET http://localhost:3000/api/users/<user-id>`; Authorization: Bearer token; Body: ไม่มี

Success response (`200`):

```json
{"data":{"id":"user-id","name":"Ann","email":"ann@example.com","profileImage":null,"bio":null}}
```
