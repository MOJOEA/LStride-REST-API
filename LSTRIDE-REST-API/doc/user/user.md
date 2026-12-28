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

## PUT `PUT /api/users`

Method/URL: `PUT http://localhost:3000/api/users`; Authorization: Bearer token; Body: `form-data`

| Key | Type | Value ตัวอย่าง |
|---|---|---|
| `name` | Text | `userA แก้ไข` |
| `gender` | Text | `...` |
| `bio` | Text | `ทดสอบ ทดสอบ ทดสอบโฟรไฟล์`|
| `profileImage` | File | เลือกรูปใหม่ที่ต้องการเพิ่ม (เพิ่มได้หลายไฟล์ สูงสุด 10) |
| `currentPassword` | Text | `...` (รหัสผ่านเดิมเพื่อยืนยันการแก้ไข)|
| `newPassword` | Text | `...` (กรณีต้องการเปลี่ยนรหัสผ่านใหม่)|


## PATCH `PATCH /api/users/:uid`

Method/URL: `PATCH http://localhost:3000/api/users/<user-id>/status`; Authorization: Bearer token admin; Body (`application/json`):

```json
{"status":"SUSPENDED"}
```

## GET `GET /api/users`

Request: `GET http://localhost:3000/api/users?name=Ann&limit=20&start=0`; Authorization: Bearer token; Body: ไม่มี

```json
{
    "data":
    [
        {
            "id":"user-id",
            "name":"Ann",
            "email":"ann@example.com",
            "profileImage":null
        }
    ]
}
```

## GET `GET /api/users/:uid`

Request: `GET http://localhost:3000/api/users/<user-id>`; Authorization: Bearer token; Body: ไม่มี

```json
{
    "data":
    {
        "id":"user-id",
        "name":"Ann",
        "gender":"...",
        "email":"ann@example.com",
        "bio":null,
        "profileImage":null,
        "followingCount":12,
        "followerCount":34,
        "followthis":false
    }
}
```
