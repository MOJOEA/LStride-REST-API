# Post API

Base URL: `http://localhost:3000` · ต้องใช้ Bearer token. รูปส่งด้วย `multipart/form-data`.

| Method | Path ที่เรียก | ใช้ทำอะไร | Query / Path | Body | สำเร็จ |
|---|---|---|---|---|---|
| `GET` | `/api/posts` | ดึง feed | `cid` club, `uid` ผู้สร้าง, `limit` default 20 (1–100), `start` default 0 | ไม่มี | `200` `{ "data": [...] }` มี `likethis`; โพสต์ที่ผูก Workout Template จะมี `workoutTemplate` ตาม `workoutTemplateSelect` |
| `GET` | `/api/posts/:id` | อ่านโพสต์ | `id` = post ID | ไม่มี | `200` `{ "data": <post> }`; โพสต์ที่ผูก Workout Template จะมี `workoutTemplate` ตาม `workoutTemplateSelect` |
| `POST` | `/api/posts` | สร้างโพสต์ | ไม่มี | multipart: `content` (จำเป็น), `title`, `clubId`, `workoutTemplateId`, files `images` สูงสุด 10 | `201` `{ "data": <post> }` |
| `PUT` | `/api/posts/:id` | แก้โพสต์เจ้าของ | `id` = post ID | multipart: `title`, `content`, `clubId`, `workoutTemplateId`, `existingImages`, files `images` | `200` `{ "message":"Post updated successfully" }` |
| `DELETE` | `/api/post/:pid` | ลบโพสต์เจ้าของหรือ admin (ประกาศใน `app.ts`) | `pid` = post ID | ไม่มี | `200` `{ "message":"Post deleted successfully" }` |

ตัวอย่างเต็ม: `GET http://localhost:3000/api/posts?uid=<user-id>&limit=20&start=0`. รูปต้องเป็น image ขนาดไม่เกิน 5 MB ต่อไฟล์. `existingImages` ระบุ path รูปเก่าที่ต้องการเก็บ. โพสต์ไม่พบ `404`; แก้ไขได้เฉพาะเจ้าของ.

## Request และ Success response

`GET /api/posts?limit=20&start=0` — Request ไม่มี body; Success response (`200`): `{"data":[{"id":"...","likethis":false,"workoutTemplate":null}]}`

`GET /api/posts/:id` — Request ไม่มี body; Success response (`200`): `{"data":{"id":"...","likethis":false,"workoutTemplate":null}}`

`POST /api/posts` — Request (`multipart/form-data`): `content` (จำเป็น), `title`, `clubId`, `workoutTemplateId`, files field `images`; Success response (`201`): `{"data":{"id":"..."}}`

`PUT /api/posts/:id` — Request (`multipart/form-data`): fields `title`, `content`, `clubId`, `workoutTemplateId`, `existingImages`, files field `images`; Success response (`200`): `{"message":"Post updated successfully"}`

`DELETE /api/post/:pid` — Request ไม่มี body; Success response (`200`): `{"message":"Post deleted successfully"}`

## ตัวอย่าง Postman: สร้างโพสต์

Method/URL: `POST http://localhost:3000/api/posts`; Authorization: Bearer token; Body: `form-data`

| Key | Type | Value ตัวอย่าง |
|---|---|---|
| `title` | Text | `Workout day` |
| `content` | Text | `วันนี้ฝึกขา` |
| `workoutTemplateId` | Text | `<template-id>` (ถ้ามี) |
| `images` | File | เลือกรูป (เพิ่มได้หลายไฟล์ สูงสุด 10) |

Success response (`201`):

```json
{"data":{"id":"post-id","title":"Workout day","content":"วันนี้ฝึกขา","workoutTemplate":null}}
```

GET `/api/posts?limit=20&start=0` และ GET `/api/posts/<post-id>` ไม่มี body; PUT ใช้ form-data ส่ง fields ที่แก้และ `existingImages` (JSON array ของ path ที่เก็บไว้); DELETE `/api/post/<post-id>` ไม่มี body.

## GET `GET /api/posts`

Request: `GET http://localhost:3000/api/posts?limit=20&start=0`; Authorization: Bearer token; Body: ไม่มี

Success response (`200`):

```json
{
  "data": [
    {
      "id": "post-id",
      "title": "Workout day",
      "content": "วันนี้ฝึกขา",
      "likethis": false,
      "workoutTemplate": null
    }
  ]
}
```

## GET `GET /api/posts/:id`

Request: `GET http://localhost:3000/api/posts/<post-id>`; Authorization: Bearer token; Body: ไม่มี

Success response (`200`):

```json
{
  "data": {
    "id": "post-id",
    "title": "Workout day",
    "content": "วันนี้ฝึกขา",
    "likethis": false,
    "workoutTemplate": null
  }
}
```
