# Follow API

Base URL: `http://localhost:3000` · ต้องใช้ Bearer token.

| Method | Path ที่เรียก | ใช้ทำอะไร | Query / Path | Body | สำเร็จ |
|---|---|---|---|---|---|
| `POST` | `/api/follow/:uid` | ติดตามผู้ใช้ | `uid` = ID ผู้ใช้ที่จะติดตาม | ไม่มี | `201` `{ "data": <follow> }` |
| `DELETE` | `/api/follow/:uid` | เลิกติดตาม | `uid` = ID ผู้ใช้ | ไม่มี | `200` `{ "message":"Unfollowed successfully" }` |
| `GET` | `/api/follow/following/:uid` | รายชื่อที่ `uid` กำลังติดตาม | `uid`; `limit` default 20 (1–100), `start` default 0 | ไม่มี | `200` `{ "data": [...] }` |
| `GET` | `/api/follow/follower/:uid` | รายชื่อผู้ติดตามของ `uid` | `uid`; `limit` default 20 (1–100), `start` default 0 | ไม่มี | `200` `{ "data": [...] }` |

ตัวอย่างเต็ม: `GET http://localhost:3000/api/follow/follower/<user-id>?limit=20&start=0`. ติดตามตัวเองหรือรายการซ้ำส่ง error ตาม service.
