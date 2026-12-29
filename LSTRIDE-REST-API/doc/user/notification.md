# Notification API

Base URL: `http://localhost:3000` · ต้องใช้ Bearer token.

| Method | Path ที่เรียก | ใช้ทำอะไร | Query / Path | Body | สำเร็จ |
|---|---|---|---|---|---|
| `GET` | `/api/notification` | ดึงประวัติ notification ของผู้ใช้ เรียงใหม่ไปเก่า เฉพาะ 30 วันที่ผ่านมา | `limit` default 20 (1–100), `cursor` จาก response ก่อนหน้า | ไม่มี | `200` `{ "data": [...], "nextCursor": null }` |
| `DELETE` | `/api/notification/:nid` | ลบ notification ของผู้ใช้ปัจจุบัน | `nid` = notification ID | ไม่มี | `200` `{ "message":"Notification deleted successfully" }` |

ตัวอย่างเต็ม: `GET http://localhost:3000/api/notification?limit=20`. หน้าถัดไปใช้ `GET /api/notification?limit=20&cursor=<nextCursor>` จาก response ก่อนหน้า. รายการที่เก่ากว่า 30 วันจะไม่ถูกส่งกลับ.

## Request และ Success response

`GET /api/notification?limit=20` — Request ไม่มี body; Success response (`200`):

```json
{
  "data": [
    {
      "id": "notification-id",
      "receiverId": "user-id",
      "userId": "actor-id",
      "clubId": "club-id",
      "templateId": null,
      "eventId": null,
      "type": "CLUB_INVITATION",
      "title": "คำเชิญเข้าร่วมกลุ่ม",
      "createdAt": "2026-12-21T10:00:00.000Z",
      "club": {
        "id": "club-id",
        "name": "Bangkok Runners",
        "profileImage": null
      },
      "user": {
        "id": "actor-id",
        "name": "Ann",
        "email": "ann@example.com",
        "profileImage": null
      }
    }
  ],
  "nextCursor": null
}
```

## ตัวอย่าง Postman

Request: `GET http://localhost:3000/api/notification?limit=20`; Authorization: Bearer token; Body: ไม่มี

Success response (`200`):

```json
{
  "data": [],
  "nextCursor": null
}
```

Request: `DELETE http://localhost:3000/api/notification/<notification-id>`; Authorization: Bearer token; Body: ไม่มี

Success response (`200`):

```json
{
  "message": "Notification deleted successfully"
}
```

`CLUB_ACTIVITY` และ `NEW_WORKOUT_TEMPLATE` ดึงจาก `ClubEvents` และ `WorkoutTemplate` ตอนเรียก history จึงไม่สร้างแถว notification ซ้ำให้สมาชิกหรือผู้ติดตามทุกคน.
