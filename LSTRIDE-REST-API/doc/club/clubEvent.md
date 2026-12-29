# Club Event API

Base URL: `http://localhost:3000` · ต้องใช้ Bearer token.

| Method | Path ที่เรียก | ใช้ทำอะไร | Query / Path | Body | สำเร็จ |
|---|---|---|---|---|---|
| `GET` | `/api/clubevent/:cid` | ดึงกิจกรรมของ club | `cid` = club ID; query `limit` default 20, `start` default 0 | ไม่มี | `200` `{ "data": [...] }` |
| `POST` | `/api/clubevent/:cid` | เพิ่มกิจกรรม | `cid` = club ID | JSON `{ "title":"...", "description":"...", "scheduledAt":"<ISO date-time>" }` | `201` `{ "data": <event> }` |
| `PUT` | `/api/clubevent/:ceid` | แก้กิจกรรม | `ceid` = club event ID | JSON `{ "title":"...", "description":"...", "scheduledAt":"<ISO date-time>" }`; ส่งเฉพาะฟิลด์ที่ต้องการแก้ได้ | `200` `{ "message":"Club event updated successfully" }` |
| `DELETE` | `/api/clubevent/:ceid` | ลบกิจกรรม | `ceid` = club event ID | ไม่มี | `200` `{ "message":"Club event deleted successfully" }` |

ตัวอย่างเต็ม: `GET http://localhost:3000/api/clubevent/<club-id>?limit=20&start=0`. สิทธิ์จัดการและรูปแบบวันเวลาถูกตรวจใน service.

## Request และ Success response

`GET /api/clubevent/:cid` — Request ไม่มี body; Success response (`200`): `{"data":[{"id":"..."}]}`

`POST /api/clubevent/:cid` — Request (`application/json`): `{"title":"วิ่งตอนเช้า","description":"วิ่งออกกำลังกาย","scheduledAt":"2026-12-21T10:00:00.000Z"}`; Success response (`201`):

```json
{"data":{"id":"event-id","creatorId":"user-id","clubId":"club-id","title":"วิ่งตอนเช้า","description":"วิ่งออกกำลังกาย","scheduledAt":"2026-12-21T10:00:00.000Z","createdAt":"2026-12-20T10:00:00.000Z","updatedAt":"2026-12-20T10:00:00.000Z"}}
```

`PUT /api/clubevent/:ceid` — Request (`application/json`) ส่งเฉพาะฟิลด์ที่ต้องการแก้ เช่น `{"title":"วิ่งช่วงเย็น"}`; Success response (`200`): `{"message":"Club event updated successfully"}`

`DELETE /api/clubevent/:ceid` — Request ไม่มี body; Success response (`200`): `{"message":"Club event deleted successfully"}`

## POST `POST /api/clubevent/:clubId`

มีแค่เจ้าของคลับที่สามารถใช้ได้
`POST http://localhost:3000/api/clubevent/<club-id>` · Body (`application/json`):

```json
{
    "title":"วิ่งตอนเช้า",
    "description":"วิ่งออกกำลังกาย",
    "scheduledAt":"2026-12-21T10:00:00.000Z"
}
```

## PUT `PUT /api/clubevent/:ceid`

มีแค่เจ้าของคลับที่สามารถใช้ได้
`POST http://localhost:3000/api/clubevent/<club-event-id>` · Body (`application/json`):

```json
{
    "title":"วิ่งตอนเช้า",
    "description":"วิ่งออกกำลังกาย แก้ไข",
    "scheduledAt":"2026-11-21T10:00:00.000Z"
}
```

## DELETE `DELETE /api/clubevent/:ceid`

มีแค่เจ้าของคลับที่สามารถใช้ได้
`DELETE http://localhost:3000/api/clubevent/<club-event-id>`; Body: ไม่มี

## GET `GET /api/clubevent/:clubId`

Request: `GET http://localhost:3000/api/clubevent/<club-id>?limit=20&start=0`; Body: ไม่มี

```json
{
    "data":
    [
        {
            "id":"event-id",
            "creatorId":"user-id",
            "clubId":"club-id",
            "title":"วิ่งตอนเช้า",
            "description":"วิ่งออกกำลังกาย",
            "scheduledAt":"2026-12-21T10:00:00.000Z",
            "createdAt":"2026-12-20T10:00:00.000Z"
        }
    ]
}
```
