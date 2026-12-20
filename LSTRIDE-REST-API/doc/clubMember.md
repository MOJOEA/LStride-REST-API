# Club Member API

Base URL: `http://localhost:3000` · ต้องใช้ Bearer token. ตัวสะกด prefix คือ `/api/ClubMember` (C และ M ตัวใหญ่).

| Method | Path ที่เรียก | ใช้ทำอะไร | Query / Path | Body | สำเร็จ |
|---|---|---|---|---|---|
| `POST` | `/api/ClubMember/:clubId/join` | เข้าร่วม club | `clubId` | ไม่มี | `201` `{ "data": <membership> }` |
| `DELETE` | `/api/ClubMember/:clubId/leave` | ออกจาก club | `clubId` | ไม่มี | `200` `{ "message":"Left club successfully" }` (หากการออกทำให้ club ถูกลบ จะเป็น `Club deleted successfully`) |
| `DELETE` | `/api/ClubMember/:clubId/kick` | owner เตะสมาชิก | `clubId` | `{ "userId":"<target-user-id>" }` | `200` `{ "message":"Member kicked successfully" }` |
| `GET` | `/api/ClubMember/:cid` | ดูรายชื่อสมาชิก | `cid` (Club ID) | ไม่มี | `200` `{ "data":[...] }` (ข้อมูลตาม `userSummarySelect`) |
| `GET` | `/api/ClubMember/:clubId/history` | ดูประวัติสมาชิก | `clubId`; `limit` default 20 (สูงสุด 100), `start` default 0 | ไม่มี | `200` `{ "data": { "history":[...], "limit":n, "start":n } }` |
| `POST` | `/api/ClubMember/:clubId/invite` | เชิญสมาชิก | `clubId` | `{ "userId":"<target-user-id>" }` | `201` `{ "data": <notification> }` |

ตัวอย่างเต็ม: `POST http://localhost:3000/api/ClubMember/<club-id>/join`. การเข้าร่วม/ออก/เตะ/เชิญซิงก์สมาชิกห้องแชตตามการทำงานของ server.
