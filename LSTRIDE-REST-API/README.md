# LStride REST API

เอกสารนี้อ้างอิง route ที่ลงทะเบียนใน `src/app.ts` และพฤติกรรมใน controllers/services ณ เวอร์ชันปัจจุบัน

## ใช้งานทั่วไป

- Base URL ในเครื่อง: `http://localhost:3000` (หรือค่าจาก `PORT`)
- ส่ง JSON ด้วย `Content-Type: application/json`; endpoint อัปโหลดรูปให้ใช้ `multipart/form-data`
- ทุก endpoint ต้องแนบ `Authorization: Bearer <token>` ยกเว้น `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/google` และ `GET /api/types`
- URL รูปที่ตอบกลับเป็น path เช่น `/uploads/posts/<filename>`; server เปิดไฟล์ใต้ `/uploads`
- response ของการอ่าน/สร้างมักครอบผลลัพธ์ด้วย `{ "data": ... }`; เมื่อ `PUT` หรือ `DELETE` สำเร็จจะตอบ `{ "message": "..." }` เท่านั้น

## เอกสารแยกตาม route

| Route file | เอกสาร |
|---|---|
| activityHistory.routes.ts | [activityHistory.md](activityHistory.md) |
| ai.routes.ts | [ai.md](ai.md) |
| auth.routes.ts | [auth.md](auth.md) |
| bodyprogress.routes.ts | [bodyprogress.md](bodyprogress.md) |
| chatroom.routes.ts | [chatroom.md](chatroom.md) |
| clubEvent.routes.ts | [clubEvent.md](clubEvent.md) |
| clubMember.routes.ts | [clubMember.md](clubMember.md) |
| club.routes.ts | [club.md](club.md) |
| comment.routes.ts | [comment.md](comment.md) |
| exercise.routes.ts | [exercise.md](exercise.md) |
| follow.routes.ts | [follow.md](follow.md) |
| like.routes.ts | [like.md](like.md) |
| message.routes.ts | [message.md](message.md) |
| notification.routes.ts | [notification.md](notification.md) |
| post.routes.ts | [post.md](post.md) |
| report.routes.ts | [report.md](report.md) |
| savedtemplate.routes.ts | [savedtemplate.md](savedtemplate.md) |
| types.routes.ts | [types.md](types.md) |
| user.routes.ts | [user.md](user.md) |
| workoutTemplate.routes.ts | [workoutTemplate.md](workoutTemplate.md) |
| workoutTemplateDetail.routes.ts | [workoutTemplateDetail.md](workoutTemplateDetail.md) |

ยังมี endpoint ลบโพสต์ `DELETE /api/post/:pid` ประกาศตรงใน `src/app.ts` ซึ่งอธิบายไว้ใน [post.md](post.md)
