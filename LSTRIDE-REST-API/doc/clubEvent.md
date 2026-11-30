# Club Event API

Base URL: `http://localhost:3000` · ต้องใช้ Bearer token.

| Method | Path ที่เรียก | ใช้ทำอะไร | Query / Path | Body | สำเร็จ |
|---|---|---|---|---|---|
| `GET` | `/api/clubevent/:cid` | ดึงกิจกรรมของ club | `cid` = club ID; query `limit` default 20, `start` default 0 | ไม่มี | `200` `{ "data": [...] }` |
| `POST` | `/api/clubevent/:cid` | เพิ่มกิจกรรม | `cid` = club ID | JSON `{ "description":"...", "scheduledAt":"<ISO date-time>" }` | `201` `{ "data": <activity> }` |
| `PUT` | `/api/clubevent/:ceid` | แก้กิจกรรม | `ceid` = club event ID | JSON `{ "description":"...", "scheduledAt":"<ISO date-time>" }` | `200` `{ "message":"Club activity updated successfully" }` |
| `DELETE` | `/api/clubevent/:ceid` | ลบกิจกรรม | `ceid` = club event ID | ไม่มี | `200` `{ "message":"Club activity deleted successfully" }` |

ตัวอย่างเต็ม: `GET http://localhost:3000/api/clubevent/<club-id>?limit=20&start=0`. สิทธิ์จัดการและรูปแบบวันเวลาถูกตรวจใน service.
