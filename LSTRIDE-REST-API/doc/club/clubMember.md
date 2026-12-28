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

## POST `POST /api/ClubMember/:clubId/join`

Method/URL: `POST http://localhost:3000/api/ClubMember/<club-id>/join`; Authorization: Bearer token; Body (`application/json`):

```json
{"userId":"<target-user-id>"}
```

## POST `POST /api/ClubMember/:clubId/invite`

Method/URL: `POST http://localhost:3000/api/ClubMember/<club-id>/invite`; Authorization: Bearer token; Body (`application/json`):

```json
{"userId":"<target-user-id>"}
```
## DELETE `DELETE /api/ClubMember/<club-id>/kick`

เจ้าของกลุ่มเท่านั้นที่ใช้ได้
Method/URL: `DELETE http://localhost:3000/api/ClubMember/<club-id>/kick`; Authorization: Bearer token; Body (`application/json`):

```json
{"userId":"<target-user-id>"}
```
## DELETE `DELETE /api/ClubMember/<club-id>/leave`

เจ้าของกลุ่มเท่านั้นที่ใช้ได้
Method/URL: `DELETE http://localhost:3000/api/ClubMember/<club-id>/leave`; Authorization: Bearer token;

## GET `GET /api/ClubMember/:clubId`

Request: `GET http://localhost:3000/api/ClubMember/<club-id>`; Authorization: Bearer token; Body: ไม่มี

```json
{
    "data":
    [
        {
            "id":"user-id",
            "name":"ชื่อผู้ใช้",
            "email":"user@example.com",
            "profileImage":null
        }
    ]
}
```

## GET `GET /api/ClubMember/:clubId/history`

Request: `GET http://localhost:3000/api/ClubMember/<club-id>/history?limit=20&start=0`; Authorization: Bearer token; Body: ไม่มี

```json
{
    "data":
    {
        "history":
        [
            {
                "id":"history-id",
                "clubId":"club-id",
                "action":"JOIN",
                "createdAt":"2026-12-21T10:00:00.000Z",
                "user":
                {
                    "id":"user-id",
                    "name":"ชื่อผู้ใช้",
                    "email":"user@example.com",
                    "profileImage":null
                }
            }
        ],
    }
}
```