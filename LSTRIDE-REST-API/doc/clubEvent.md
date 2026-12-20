# Club Event API

Base URL: `http://localhost:3000` · ต้องใช้ Bearer token.

| Method | Path ที่เรียก | ใช้ทำอะไร | Query / Path | Body | สำเร็จ |
|---|---|---|---|---|---|
| `GET` | `/api/clubevent/:cid` | ดึงกิจกรรมของ club | `cid` = club ID; query `limit` default 20, `start` default 0 | ไม่มี | `200` `{ "data": [...] }` |
| `POST` | `/api/clubevent/:cid` | เพิ่มกิจกรรม | `cid` = club ID | JSON `{ "description":"...", "scheduledAt":"<ISO date-time>" }` | `201` `{ "data": <activity> }` |
| `PUT` | `/api/clubevent/:ceid` | แก้กิจกรรม | `ceid` = club event ID | JSON `{ "description":"...", "scheduledAt":"<ISO date-time>" }` | `200` `{ "message":"Club activity updated successfully" }` |
| `DELETE` | `/api/clubevent/:ceid` | ลบกิจกรรม | `ceid` = club event ID | ไม่มี | `200` `{ "message":"Club activity deleted successfully" }` |

ตัวอย่างเต็ม: `GET http://localhost:3000/api/clubevent/<club-id>?limit=20&start=0`. สิทธิ์จัดการและรูปแบบวันเวลาถูกตรวจใน service.

## Request และ Success response

`GET /api/clubevent/:cid` — Request ไม่มี body; Success response (`200`): `{"data":[{"id":"..."}]}`

`POST /api/clubevent/:cid` และ `PUT /api/clubevent/:ceid` — Request (`application/json`): `{"description":"...","scheduledAt":"2026-12-21T10:00:00.000Z"}`; ตอบตามลำดับ (`201`) `{"data":{"id":"..."}}` และ (`200`) `{"message":"Club activity updated successfully"}`

`DELETE /api/clubevent/:ceid` — Request ไม่มี body; Success response (`200`): `{"message":"Club activity deleted successfully"}`

## ตัวอย่าง GET

Request: `GET http://localhost:3000/api/clubevent/<club-id>?limit=20&start=0`; Body: ไม่มี

Success response (`200`):

```json
{"data":[{"id":"event-id","description":"วิ่งออกกำลังกาย","scheduledAt":"2026-12-21T10:00:00.000Z"}]}
```

## ตัวอย่าง Postman

`POST http://localhost:3000/api/clubevent/<club-id>` · Body (`application/json`):

```json
{"description":"วิ่งออกกำลังกาย","scheduledAt":"2026-12-21T10:00:00.000Z"}
```

Success response (`201`):

```json
{"data":{"id":"activity-id","description":"วิ่งออกกำลังกาย","scheduledAt":"2026-12-21T10:00:00.000Z"}}
```

`PUT http://localhost:3000/api/clubevent/<event-id>` ใช้ JSON body แบบเดียวกัน; สำเร็จตอบ (`200`) `{"message":"Club activity updated successfully"}`. GET ใช้ `GET /api/clubevent/<club-id>?limit=20&start=0` และไม่มี body; DELETE ใช้ `DELETE /api/clubevent/<event-id>` และไม่มี body.
