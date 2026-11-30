# Comment API

Base URL: `http://localhost:3000` · ต้องใช้ Bearer token.

| Method | Path ที่เรียก | ใช้ทำอะไร | Query / Path | Body | สำเร็จ |
|---|---|---|---|---|---|
| `POST` | `/api/comments/:postId` | เพิ่ม comment | `postId` | JSON `{ "content":"ข้อความ" }` | `201` `{ "data": <comment> }` |
| `GET` | `/api/comments/:postId` | อ่าน comments ของโพสต์ | `postId` | ไม่มี | `200` `{ "data": [...] }` |
| `PUT` | `/api/comments/:commentId` | แก้ comment | `commentId` | JSON `{ "content":"ข้อความใหม่" }` | `200` `{ "message":"Comment updated successfully" }` |
| `DELETE` | `/api/comments/:commentId` | ลบ comment | `commentId` | ไม่มี | `200` `{ "message":"Comment deleted successfully" }` |

ตัวอย่างเต็ม: `POST http://localhost:3000/api/comments/<post-id>` พร้อม body JSON. `content` ต้องไม่ว่าง; การแก้/ลบถูกจำกัดตามสิทธิ์ที่ service ตรวจ.
