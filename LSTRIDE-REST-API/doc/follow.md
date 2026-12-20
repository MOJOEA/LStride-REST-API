# Follow API

Base URL: `http://localhost:3000` · ต้องใช้ Bearer token.

| Method | Path ที่เรียก | ใช้ทำอะไร | Query / Path | Body | สำเร็จ |
|---|---|---|---|---|---|
| `POST` | `/api/follow/:uid` | ติดตามผู้ใช้ | `uid` = ID ผู้ใช้ที่จะติดตาม | ไม่มี | `201` `{ "message":"Followed successfully" }` |
| `DELETE` | `/api/follow/:uid` | เลิกติดตาม | `uid` = ID ผู้ใช้ | ไม่มี | `200` `{ "message":"Unfollowed successfully" }` |
| `GET` | `/api/follow/following/:uid` | ตรวจ/ดึงรายการที่ `uid` กำลังติดตาม | `uid`; `limit` default 20 (1–100), `start` default 0 | ไม่มี | `200` `{ "message":"Following users retrieved successfully" }` |
| `GET` | `/api/follow/follower/:uid` | ตรวจ/ดึงรายการผู้ติดตามของ `uid` | `uid`; `limit` default 20 (1–100), `start` default 0 | ไม่มี | `200` `{ "message":"Followers retrieved successfully" }` |

ตัวอย่างเต็ม: `GET http://localhost:3000/api/follow/follower/<user-id>?limit=20&start=0`. ทุก endpoint ในชุดนี้ส่งกลับเฉพาะ `message` ไม่มี `data` รวมถึง GET ซึ่งจะไม่ส่งรายชื่อผู้ใช้กลับมา. ติดตามตัวเองหรือรายการซ้ำส่ง error ตาม service.

## Request และ Success response

ทุกเส้นทางไม่มี request body. `POST /api/follow/:uid` ตอบ (`201`) `{"message":"Followed successfully"}`; `DELETE /api/follow/:uid` ตอบ (`200`) `{"message":"Unfollowed successfully"}`.

`GET /api/follow/following/:uid?limit=20&start=0` ตอบ (`200`) `{"message":"Following users retrieved successfully"}`; `GET /api/follow/follower/:uid?limit=20&start=0` ตอบ (`200`) `{"message":"Followers retrieved successfully"}`.
