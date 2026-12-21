# Chatroom API

Base URL: `http://localhost:3000` · ต้องใช้ Bearer token.

| Method | Path ที่เรียก | ใช้ทำอะไร | Query | Body | สำเร็จ |
|---|---|---|---|---|---|
| `GET` | `/api/chatroom` | ดึงห้องแชตของผู้ใช้ปัจจุบัน | `limit` default 20 (1–100), `start` default 0, `name` ค้นหาชื่อ | ไม่มี | `200` `{ "data": [...] }` |

ตัวอย่างเต็ม: `GET http://localhost:3000/api/chatroom?limit=20&start=0&name=Stride`. `start` คือจำนวนรายการที่ข้าม. Error ภายใน `500`.

## Request และ Success response

`GET /api/chatroom?limit=20&start=0&name=Stride` — Request ไม่มี body; Success response (`200`):

```json
{"data":[{"id":"..."}]}
```

## ตัวอย่าง Postman

Request: `GET http://localhost:3000/api/chatroom?limit=20&start=0&name=Stride`; Authorization: Bearer token; Body: ไม่มี

Success response (`200`):

```json
{"data":[{"id":"chat-id","name":"Workout group","profileImage":"/uploads/club_profileImage/group.jpg","lastMessage":"Hello"}]}
```
