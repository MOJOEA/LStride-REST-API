# Like API

Base URL: `http://localhost:3000` · ต้องใช้ Bearer token.

| Method | Path ที่เรียก | ใช้ทำอะไร | Query / Path | Body | สำเร็จ |
|---|---|---|---|---|---|
| `POST` | `/api/likes/:postId` | กดถูกใจโพสต์ | `postId` | ไม่มี | `201` `{ "message":"Post liked successfully" }` |
| `DELETE` | `/api/likes/:postId` | ยกเลิกถูกใจ | `postId` | ไม่มี | `200` `{ "message":"Post unliked successfully" }` |

ตัวอย่างเต็ม: `POST http://localhost:3000/api/likes/<post-id>`. โพสต์ไม่พบ, like ซ้ำ หรือ unlike ที่ไม่มีอยู่จะตอบ error.

## Request และ Success response

ทั้งสองเส้นทางไม่มี request body. `POST /api/likes/:postId` ตอบ (`201`) `{"message":"Post liked successfully"}`; `DELETE /api/likes/:postId` ตอบ (`200`) `{"message":"Post unliked successfully"}`.
