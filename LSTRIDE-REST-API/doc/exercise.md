# Exercise API

Base URL: `http://localhost:3000` · ทุกเส้นทางต้องใช้ Bearer token.

| Method | Path ที่เรียก | ใช้ทำอะไร | Query / Path | Body | สำเร็จ |
|---|---|---|---|---|---|
| `GET` | `/api/exercises` | ค้นหาท่า | `name`, `equipment`, `level`, `category`, `muscle`, `limit` | ไม่มี | `200` `{ "data": [...] }` |
| `GET` | `/api/exercises/:id` | ดูท่าตาม ID | `id` | ไม่มี | `200` `{ "data": <exercise> }` |
| `POST` | `/api/exercises` | เพิ่มท่า (admin เท่านั้น) | ไม่มี | multipart: `name`, `force`, `level`, `mechanic`, `equipment`, `primaryMuscles`, `secondaryMuscles`, `instructions` (array ส่งเป็น JSON string), `category`, files `images` สูงสุด 10 | `201` `{ "data": <exercise> }` |
| `PUT` | `/api/exercises/:id` | แก้ท่า (admin เท่านั้น) | `id` | multipart ส่ง fields ที่แก้; array ส่งเป็น JSON string; files `images` สูงสุด 10; `existingImages` เป็น JSON string ของ path รูปเดิมที่ต้องการเก็บ | `200` `{ "message":"Exercise updated successfully" }` |
| `DELETE` | `/api/exercises/:id` | ลบท่า (admin เท่านั้น) | `id` | ไม่มี | `200` `{ "message":"Exercise deleted successfully" }` |

ตัวอย่างเต็ม: `GET http://localhost:3000/api/exercises?name=squat&level=beginner&limit=20`. รูปอัปโหลดเป็นไฟล์ภาพผ่าน field `images`; PUT จะเก็บรูปเดิมทั้งหมดหากไม่ส่ง `existingImages` และลบรูปเดิมที่ไม่อยู่ในรายการ `existingImages`.
