# Report API

Base URL: `http://localhost:3000` · ต้องใช้ Bearer token.

| Method | Path ที่เรียก | ใช้ทำอะไร | Query / Path | Body | สำเร็จ |
|---|---|---|---|---|---|
| `GET` | `/api/report` | ดึงรายการ report ใหม่ไปเก่า และกรองผลได้ | `limit` default 20 (1–100), `start` default 0, `status`, `type` (ระบุพร้อมกันได้) | ไม่มี | `200` `{ "data": [...] }` |
| `POST` | `/api/report/:pid` | รายงานโพสต์ | `pid` = post ID | JSON `{ "type":"SPAM", "reason":"เหตุผล" }` (`type` ไม่ส่งได้ ใช้ `OTHER`) | `201` `{ "message":"Report submitted successfully" }` |
| `DELETE` | `/api/report/:pid` | ลบ report ของผู้ใช้ปัจจุบันสำหรับโพสต์ | `pid` = post ID | ไม่มี | `200` `{ "message":"Report deleted successfully" }` |

ตัวอย่างเต็ม: `POST http://localhost:3000/api/report/<post-id>` พร้อม reason. ไม่พบโพสต์/report จะส่ง error.

## Request และ Success response

`GET /api/report?limit=20&start=0&status=PENDING&type=SPAM` — Request ไม่มี body; `status` และ `type` เป็น optional และใช้พร้อมกันได้; Success response (`200`): `{"data":[{"id":"..."}]}` (admin เท่านั้น). `status`: `PENDING`, `REVIEWED`, `REJECTED`, `RESOLVED`; `type`: `SPAM`, `HARASSMENT`, `INAPPROPRIATE_CONTENT`, `FALSE_INFORMATION`, `VIOLENCE`, `OTHER`.

`POST /api/report/:pid` — Request (`application/json`): `{"type":"SPAM","reason":"ข้อความซ้ำหลายครั้ง"}`; Success response (`201`): `{"message":"Report submitted successfully"}`. `type` รับ `SPAM`, `HARASSMENT`, `INAPPROPRIATE_CONTENT`, `FALSE_INFORMATION`, `VIOLENCE`, `OTHER`; หากไม่ส่งจะใช้ `OTHER`.

`DELETE /api/report/:pid` — Request ไม่มี body; ลบ report ตาม post ID และ user ID จาก token; Success response (`200`): `{"message":"Report deleted successfully"}`

## ตัวอย่าง Postman: รายงานโพสต์

Method/URL: `POST http://localhost:3000/api/report/<post-id>`; Authorization: Bearer token; Body (`application/json`):

```json
{"reason":"เนื้อหาไม่เหมาะสม"}
```

Success response (`201`):

```json
{"message":"Report submitted successfully"}
```

GET รายงานต้องใช้ token admin; DELETE ไม่มี body และใช้ post ID. ผู้ใช้ลบได้เฉพาะ report ที่ตนเองสร้าง.

## ตัวอย่าง GET reports

Request: `GET http://localhost:3000/api/report?limit=20&start=0&status=PENDING&type=SPAM`; Authorization: Bearer token admin; Body: ไม่มี. ส่ง `status` หรือ `type` อย่างใดอย่างหนึ่งเพื่อกรองค่าเดียว หรือส่งทั้งคู่เพื่อกรองทั้งสองเงื่อนไขพร้อมกัน.

Success response (`200`):

```json
{"data":[{"id":"report-id","reporterId":"user-id","postId":"post-id","reason":"ข้อความซ้ำหลายครั้ง","type":"SPAM","status":"PENDING","createdAt":"2026-12-21T10:00:00.000Z","reporter":{"id":"user-id","name":"Ann","profileImage":null},"post":{"id":"post-id","title":"โพสต์ตัวอย่าง","content":"...","images":[],"creator":{"id":"creator-id","name":"Bob","email":"bob@example.com","profileImage":null}}}]}
```
