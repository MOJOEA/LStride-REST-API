# Message API

Base URL: `http://localhost:3000` · ต้องใช้ Bearer token.

| Method | Path ที่เรียก | ใช้ทำอะไร | Query / Path | Body | สำเร็จ |
|---|---|---|---|---|---|
| `POST` | `/api/message/:chatId` | ส่งข้อความ/รูปเข้า chat และอัปเดต `lastMessage` ของห้องนั้น | `chatId` = ID ห้องแชต | JSON `{ "text":"ข้อความ", "imageUrl":"<URL>" }` ส่งอย่างน้อยหนึ่งค่า | `200` `{ "message":"Message sent successfully" }` |

ตัวอย่างเต็ม: `POST http://localhost:3000/api/message/<chat-id>` พร้อม body JSON. หลังบันทึกลง Firestore แล้ว server บันทึกข้อความล่าสุดลง `Chatroom.lastMessage` ในฐานข้อมูล; ถ้าส่งเฉพาะรูปจะใช้ `ส่งรูปภาพ`. ห้องผู้ใช้ไม่พบ `404`; body ไม่ครบ `400`; error ภายใน `500`. ส่งข้อความผ่าน Firebase.

## Request และ Success response

`POST /api/message/:chatId`

Request (`application/json`):

```json
{"text":"สวัสดี","imageUrl":"<optional URL>"}
```

Success response (`200`):

```json
{"message":"Message sent successfully"}
```

## ตัวอย่าง Postman

Method/URL: `POST http://localhost:3000/api/message/<chat-id>`; Authorization: Bearer token; Body (`application/json`):

```json
{"text":"สวัสดีครับ","imageUrl":"https://example.com/photo.jpg"}
```

Success response (`200`):

```json
{"message":"Message sent successfully"}
```
