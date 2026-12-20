# Comment API

Base URL: `http://localhost:3000` · ต้องใช้ Bearer token.

| Method | Path ที่เรียก | ใช้ทำอะไร | Query / Path | Body | สำเร็จ |
|---|---|---|---|---|---|
| `POST` | `/api/comments/:postId` | เพิ่ม comment | `postId` | JSON `{ "content":"ข้อความ" }` | `201` `{ "data": <comment> }` |
| `GET` | `/api/comments/:postId` | อ่าน comments ของโพสต์ | `postId` | ไม่มี | `200` `{ "data": [...] }` |
| `PUT` | `/api/comments/:commentId` | แก้ comment | `commentId` | JSON `{ "content":"ข้อความใหม่" }` | `200` `{ "message":"Comment updated successfully" }` |
| `DELETE` | `/api/comments/:commentId` | ลบ comment | `commentId` | ไม่มี | `200` `{ "message":"Comment deleted successfully" }` |

ตัวอย่างเต็ม: `POST http://localhost:3000/api/comments/<post-id>` พร้อม body JSON. `content` ต้องไม่ว่าง; การแก้/ลบถูกจำกัดตามสิทธิ์ที่ service ตรวจ.

## Request และ Success response

`POST /api/comments/:postId` และ `PUT /api/comments/:commentId` — Request (`application/json`): `{"content":"ข้อความ"}`; Success response ตามลำดับ (`201`) `{"data":{"id":"..."}}` และ (`200`) `{"message":"Comment updated successfully"}`

`GET /api/comments/:postId` — Request ไม่มี body; Success response (`200`): `{"data":[{"id":"...","content":"..."}]}`

`DELETE /api/comments/:commentId` — Request ไม่มี body; Success response (`200`): `{"message":"Comment deleted successfully"}`

## ตัวอย่าง Postman

`POST http://localhost:3000/api/comments/<post-id>` · Body (`application/json`):

```json
{"content":"วันนี้ทำได้ดีมาก"}
```

Success response (`201`):

```json
{"data":{"id":"comment-id","content":"วันนี้ทำได้ดีมาก"}}
```

PUT ใช้ JSON body `{"content":"ข้อความที่แก้"}` และตอบ `{"message":"Comment updated successfully"}`; GET และ DELETE ไม่มี body.

## ตัวอย่าง GET comments

Request: `GET http://localhost:3000/api/comments/<post-id>`; Authorization: Bearer token; Body: ไม่มี

Success response (`200`):

```json
{"data":[{"id":"comment-id","content":"วันนี้ทำได้ดีมาก","userId":"user-id"}]}
```
