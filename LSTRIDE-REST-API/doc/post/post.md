# Post API

Base URL: `http://localhost:3000` · ต้องใช้ Bearer token. รูปส่งด้วย `multipart/form-data`.

| Method | Path ที่เรียก | ใช้ทำอะไร | Query / Path | Body | สำเร็จ |
|---|---|---|---|---|---|
| `GET` | `/api/posts` | ดึง feed | `cid` club, `uid` ผู้สร้าง, `limit` default 20 (1–100), `start` default 0 | ไม่มี | `200` `{ "data": [...] }` มี `likethis`, `reportthis`, `_count.comments`; โพสต์ที่ผูก Workout Template จะมี `workoutTemplate` ตาม `workoutTemplateSelect` |
| `GET` | `/api/posts/:id` | อ่านโพสต์ | `id` = post ID | ไม่มี | `200` `{ "data": <post> }` มี `likethis`, `reportthis`, `_count.comments`; โพสต์ที่ผูก Workout Template จะมี `workoutTemplate` ตาม `workoutTemplateSelect` |
| `POST` | `/api/posts` | สร้างโพสต์ | ไม่มี | multipart: `content` (จำเป็น), `title`, `clubId`, `workoutTemplateId`, files `images` สูงสุด 10 | `201` `{ "data": <post> }` |
| `PUT` | `/api/posts/:id` | แก้โพสต์เจ้าของ | `id` = post ID | multipart: `title`, `content`, `clubId`, `workoutTemplateId`, `existingImages`, files `images` | `200` `{ "message":"Post updated successfully" }` |
| `DELETE` | `/api/post/:pid` | ลบโพสต์เจ้าของหรือ admin (ประกาศใน `app.ts`) | `pid` = post ID | ไม่มี | `200` `{ "message":"Post deleted successfully" }` |

ตัวอย่างเต็ม: `GET http://localhost:3000/api/posts?uid=<user-id>&limit=20&start=0`. รูปต้องเป็น image ขนาดไม่เกิน 5 MB ต่อไฟล์. `existingImages` ระบุ path รูปเก่าที่ต้องการเก็บ. โพสต์ไม่พบ `404`; แก้ไขได้เฉพาะเจ้าของ.

## Request และ Success response

## POST `POST /api/posts`

Method/URL: `POST http://localhost:3000/api/posts`; Authorization: Bearer token; Body: `form-data`

| Key | Type | Value ตัวอย่าง |
|---|---|---|
| `title` | Text | `ทดสอบกันจ้า` |
| `content` | Text | `ทดสอบ ทดสอบ ทดสอบ ทดสอบ` |
| `clubId` | Text | `<club-id>` (กรณีสร้างโพสต์ในคลับ) |
| `workoutTemplateId` | Text | `<template-id>` (ถ้ามี) |
| `images` | File | เลือกรูป (เพิ่มได้หลายไฟล์ สูงสุด 10) |

## PUT `PUT /api/posts/:pid`

Method/URL: `PUT http://localhost:3000/api/posts/:pid`; Authorization: Bearer token; Body: `form-data`

| Key | Type | Value ตัวอย่าง |
|---|---|---|
| `title` | Text | `ทดสอบกันจ้า` |
| `content` | Text | `ทดสอบ ทดสอบ ทดสอบ ทดสอบ` |
| `clubId` | Text | `<club-id>` (กรณีสร้างโพสต์ในคลับ) |
| `workoutTemplateId` | Text | `<template-id>` (ถ้ามี) |
| `existingImages` | File | ["/uploads/posts/1794608029839-841074730.jpg", ...] (ลิชรูปเดิมหากพาทต์ไหนหายไปคือเอาออก) |
| `images` | File | เลือกรูปใหม่ที่ต้องการเพิ่ม (เพิ่มได้หลายไฟล์ สูงสุด 10) |

## DELETE `DELETE /api/posts/:pid`

Method/URL: `DELETE http://localhost:3000/api/posts/:pid`; Authorization: Bearer token;

## GET `GET /api/posts`

Request: `GET http://localhost:3000/api/posts?limit=20&start=0`; Authorization: Bearer token; Body: ไม่มี

Success response (`200`):

```json
{
  "data": [
    {
            "id": "cmxwuwe9t00008cuscwkww83r",
            "creatorId": "cmwr4vlg7000018usa84hpkqb",
            "clubId": null,
            "title": "ทดสอบกันจ้า",
            "content": "ทดสอบ ทดสอบ ทดสอบ ทดสอบ",
            "images": [
                "/uploads/posts/1797832244713-658645436.jpg",
                "/uploads/posts/1797832244736-413726909.jpg",
                "/uploads/posts/1797832244773-290422385.jpg"
            ],
            "createdAt": "2026-12-21T05:50:44.801Z",
            "updatedAt": "2026-12-21T05:50:44.801Z",
            "creator": {
                "id": "cmwr4vlg7000018usa84hpkqb",
                "name": "user A",
                "email": "test@example.com",
                "profileImage": null
            },
            "workoutTemplate": {
                "id": "cmwsklp8j00001cusvpcj4o3v",
                "name": "พี่มาแล้วน้อง Day4",
                "description": "ตารางฝึกสำหรับทดสอบ ธาดา",
                "visibility": "PUBLIC",
                "createdAt": "2026-11-23T01:11:42.595Z",
                "updatedAt": "2026-11-23T01:11:42.595Z",
                "creator": {
                    "id": "cmwr4vlg7000018usa84hpkqb",
                    "name": "user A",
                    "email": "test@example.com",
                    "profileImage": null
                }
            },
            "_count": {
                "likes": 0,
                "comments": 0
            },
            "likethis": false,
            "reportthis": false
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
        "id": "cmxwuwe9t00008cuscwkww83r",
        "creatorId": "cmwr4vlg7000018usa84hpkqb",
        "clubId": null,
        "title": "ทดสอบกันจ้า",
        "content": "ทดสอบ ทดสอบ ทดสอบ ทดสอบ",
        "images": [
            "/uploads/posts/1797832244713-658645436.jpg",
            "/uploads/posts/1797832244736-413726909.jpg",
            "/uploads/posts/1797832244773-290422385.jpg"
        ],
        "createdAt": "2026-12-21T05:50:44.801Z",
        "updatedAt": "2026-12-21T05:50:44.801Z",
        "creator": {
            "id": "cmwr4vlg7000018usa84hpkqb",
            "name": "user A",
            "email": "test@example.com",
            "profileImage": null
        },
        "workoutTemplate": {
            "id": "cmwsklp8j00001cusvpcj4o3v",
            "name": "พี่มาแล้วน้อง Day4",
            "description": "ตารางฝึกสำหรับทดสอบ ธาดา",
            "visibility": "PUBLIC",
            "createdAt": "2026-11-23T01:11:42.595Z",
            "updatedAt": "2026-11-23T01:11:42.595Z",
            "creator": {
                "id": "cmwr4vlg7000018usa84hpkqb",
                "name": "user A",
                "email": "test@example.com",
                "profileImage": null
            }
        },
        "_count": {
            "likes": 0,
            "comments": 0
        },
        "likethis": false,
        "reportthis": false
    }
}
```

ฟิลด์ในตัวอย่างอิง `postSelect` และ `workoutTemplateSelect`; `postListSelect` ใช้ `likes` ภายในเพื่อคำนวณ `likethis` และนับคอมเมนต์ใน `_count.comments`. `reportthis` เป็น `null` เมื่อเป็นโพสต์ของผู้ใช้ปัจจุบัน; มิฉะนั้นเป็น `true` หรือ `false`. `likes` ภายในไม่ถูกส่งกลับใน response.
