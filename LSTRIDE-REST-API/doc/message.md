# Message API

Base URL: `http://localhost:3000` · ต้องใช้ Bearer token.

| Method | Path ที่เรียก | ใช้ทำอะไร | Query / Path | Body | สำเร็จ |
|---|---|---|---|---|---|
| `POST` | `/api/message/:chatId` | ส่งข้อความ/รูปเข้า chat | `chatId` = ID ห้องแชต | JSON `{ "text":"ข้อความ", "imageUrl":"<URL>" }` ส่งอย่างน้อยหนึ่งค่า | `200` `{ "data": { "messageId":"..." } }` |

ตัวอย่างเต็ม: `POST http://localhost:3000/api/message/<chat-id>` พร้อม body JSON. ห้องไม่พบ `404`; body ไม่ครบ `400`; error ภายใน `500`. ส่งข้อความผ่าน Firebase.
