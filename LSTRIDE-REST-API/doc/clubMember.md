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

## Request และ Success response

`POST /api/ClubMember/:clubId/join` — Request ไม่มี body; Success response (`201`): `{"data":{"id":"..."}}`

`DELETE /api/ClubMember/:clubId/leave` — Request ไม่มี body; Success response (`200`): `{"message":"Left club successfully"}` (อาจตอบ `Club deleted successfully` เมื่อ club ถูกลบ)

`DELETE /api/ClubMember/:clubId/kick` และ `POST /api/ClubMember/:clubId/invite` — Request (`application/json`): `{"userId":"<target-user-id>"}`; สำเร็จตอบตามลำดับ `200` `{"message":"Member kicked successfully"}` และ `201` `{"data":{"id":"..."}}`

`GET /api/ClubMember/:cid` — Request ไม่มี body; Success response (`200`): `{"data":[{"id":"...","user":{"id":"...","name":"..."}}]}`

`GET /api/ClubMember/:clubId/history?limit=20&start=0` — Request ไม่มี body; Success response (`200`): `{"data":{"history":[],"limit":20,"start":0}}`

## ตัวอย่าง GET รายชื่อสมาชิก

Request: `GET http://localhost:3000/api/ClubMember/<club-id>`; Authorization: Bearer token; Body: ไม่มี

Success response (`200`):

```json
{"data":[{"id":"member-id","user":{"id":"user-id","name":"ชื่อผู้ใช้","profileImage":null}}]}
```

## ตัวอย่าง GET ประวัติสมาชิก

Request: `GET http://localhost:3000/api/ClubMember/<club-id>/history?limit=20&start=0`; Authorization: Bearer token; Body: ไม่มี

Success response (`200`):

```json
{"data":{"history":[],"limit":20,"start":0}}
```

## ตัวอย่าง Postman: เชิญสมาชิก

Method/URL: `POST http://localhost:3000/api/ClubMember/<club-id>/invite`; Authorization: Bearer token; Body (`application/json`):

```json
{"userId":"<target-user-id>"}
```

Success response (`201`):

```json
{"data":{"id":"notification-id"}}
```

Kick ใช้ `DELETE /api/ClubMember/<club-id>/kick` กับ JSON body แบบเดียวกัน. Join/leave และ GET ไม่มี body; GET สมาชิกใช้ `/api/ClubMember/<club-id>`, ประวัติใช้ `/api/ClubMember/<club-id>/history?limit=20&start=0`.
