# Chatroom API

Base URL: `http://localhost:3000` · ต้องใช้ Bearer token.

| Method | Path ที่เรียก | ใช้ทำอะไร | Query / Path | Body | สำเร็จ |
|---|---|---|---|---|---|
| `GET` | `/api/chatroom` | ดึงห้องแชตของผู้ใช้ปัจจุบัน เรียงตามเวลาที่อัปเดตล่าสุด | `limit` default 20 (1–100), `start` default 0, `name` ค้นหาชื่อห้อง | ไม่มี | `200` `{ "data": [...] }` |

ตัวอย่างเต็ม: `GET http://localhost:3000/api/chatroom?limit=20&start=0&name=Stride`. `start` คือจำนวนรายการที่ข้าม. ค้นหาชื่อแบบไม่แยกตัวพิมพ์เล็ก/ใหญ่. ห้องแชตส่วนตัวจะแสดงเมื่อผู้ใช้กำลังติดตามอีกฝ่าย หรือมีข้อความในห้องแล้ว.

## Request และ Success response

`GET /api/chatroom?limit=20&start=0&name=Stride` — Request ไม่มี body; Success response (`200`):

```json
{
  "data": [
    {
      "id": "chat-id",
      "name": "Stride Runners",
      "profileImage": "/uploads/club_profileImage/group.jpg",
      "lastMessage": "เจอกันที่สนามนะ",
      "updatedAt": "2026-12-21T10:00:00.000Z"
    }
  ]
}
```