# Notification API

Base URL: `http://localhost:3000` · ต้องใช้ Bearer token.

| Method | Path ที่เรียก | ใช้ทำอะไร | Query | Body | สำเร็จ |
|---|---|---|---|---|---|
| `GET` | `/api/notification` | ดึง notification ของผู้ใช้ปัจจุบัน เรียงใหม่ไปเก่า | `limit` default 20 (1–100), `start` default 0 | ไม่มี | `200` `{ "data": [...] }` |

ตัวอย่างเต็ม: `GET http://localhost:3000/api/notification?limit=20&start=0`. Error ภายใน `500`. ปัจจุบันไม่มี route สำหรับอ่านแล้ว/ลบ notification.

## Request และ Success response

`GET /api/notification?limit=20&start=0` — Request ไม่มี body; Success response (`200`):

```json
{"data":[{"id":"...","type":"...","createdAt":"..."}]}
```

## ตัวอย่าง Postman

Request: `GET http://localhost:3000/api/notification?limit=20&start=0`; Authorization: Bearer token; Body: ไม่มี

Success response (`200`):

```json
{"data":[{"id":"notification-id","receiverId":"user-id","userId":"actor-id","clubId":"club-id","type":"CLUB_INVITATION","readAt":null,"createdAt":"2026-12-21T10:00:00.000Z","club":{"id":"club-id","name":"Bangkok Runners","profileImage":null}}]}
```
