# Types API

Base URL: `http://localhost:3000` · ไม่ต้องใช้ token.

| Method | Path ที่เรียก | ใช้ทำอะไร | Query / Body | สำเร็จ |
|---|---|---|---|---|
| `GET` | `/api/types` | อ่าน enum และค่าที่ exercise รองรับ | ไม่มี | `200` `{ "data": { "enums": ..., "exercise": ... } }` |

ตัวอย่างเต็ม: `GET http://localhost:3000/api/types`. Response `enums` ประกอบด้วย `userRole`, `userStatus`, `clubRole`, `clubJoinPolicy`, `visibility`, `reportStatus`, `reportType`, `notificationType`, `chatType`; `exercise` ประกอบด้วย `force`, `level`, `mechanic`, `equipment`, `muscles`, `category`.

## Request และ Success response

`GET /api/types` — ไม่ต้องใช้ token และไม่มี request body. Success response (`200`):

```json
{"data":{"enums":{"userRole":[],"userStatus":[],"clubRole":[],"clubJoinPolicy":[],"visibility":[],"reportStatus":[],"reportType":[],"notificationType":[],"chatType":[]},"exercise":{"force":[],"level":[],"mechanic":[],"equipment":[],"muscles":[],"category":[]}}}
```
