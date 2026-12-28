# Club API

Base URL: `http://localhost:3000` · ทุกเส้นทางต้องใช้ Bearer token.

| Method | Path ที่เรียก | ใช้ทำอะไร | Query / Path | Body | สำเร็จ |
|---|---|---|---|---|---|
| `GET` | `/api/clubs` | ค้นหารายการ club; ตั้ง `me=true` เพื่อดูเฉพาะคลับที่เราเป็นสมาชิก | `limit` default 10 (1–100), `start` default 0, `name`, `me` (`true`/`false`, default `false`) | ไม่มี | `200` `{ "data": [...] }` |
| `GET` | `/api/clubs/:clubId` | ดู club ตาม ID | `clubId` | ไม่มี | `200` `{ "data": <club> }` |
| `POST` | `/api/clubs` | สร้าง club | ไม่มี | multipart: `name` (จำเป็น), `description`, `joinPolicy`, files `profileImage`, `bannerImage` | `201` `{ "data": <club> }` |
| `PUT` | `/api/clubs/:clubId` | แก้ club | `clubId` | multipart ต้องมี keys `name`, `description`, `joinPolicy`, `profileImage`, `bannerImage`; ไฟล์แนบได้ field ละ 1 | `200` `{ "message":"Club updated successfully" }` |
| `DELETE` | `/api/clubs/:clubId` | ลบ club | `clubId` | ไม่มี | `200` `{ "message":"Club deleted successfully" }` |

ตัวอย่างเต็ม: `GET http://localhost:3000/api/clubs?name=Bangkok&me=true&limit=10&start=0` (ต้องแนบ token; ส่ง `me=true` เพื่อกรองเป็นสมาชิก รวมถึง owner). เมื่อ `me=false` หรือไม่ส่ง `me` จะได้รายการคลับทั่วไป; ใช้ `name` ร่วมกับ `me` ได้. รูปต้องเป็น image ไม่เกิน 5 MB ต่อไฟล์. ตอนแก้ไขส่ง path รูปเดิมเป็นค่า field หากไม่อัปโหลดรูปใหม่.

## Request และ Success response

## POST `POST /api/clubs`

Method/URL: `POST http://localhost:3000/api/clubs`; Authorization: Bearer token; Body: `form-data`

| Key | Type | Value ตัวอย่าง |
|---|---|---|
| `name` | Text | `Bangkok Runners` |
| `description` | Text | `กลุ่มวิ่งในกรุงเทพฯ` |
| `joinPolicy` | Text | `PUBLIC` |
| `profileImage` | File | เลือกรูปโปรไฟล์ |
| `bannerImage` | File | เลือกรูปแบนเนอร์ |

## PUT `PUT /api/clubs`

มีแค่เจ้าของคลับที่สามารถใช้ได้ Method/URL: `PUT http://localhost:3000/api/clubs/<club-id>`; Authorization: Bearer token; Body: `form-data`

| Key | Type | Value ตัวอย่าง |
|---|---|---|
| `name` | Text | `Bangkok Runners แก้ไข` |
| `description` | Text | `กลุ่มวิ่งในกรุงเทพฯ แก้ไข` |
| `joinPolicy` | Text | `PUBLIC` |
| `profileImage` | File | เลือกรูปโปรไฟล์ |
| `bannerImage` | File | เลือกรูปแบนเนอร์ |

## DELETE `DELETE /api/clubs`

มีแค่เจ้าของคลับที่สามารถใช้ได้ Method/URL: `DELETE http://localhost:3000/api/clubs/<club-id>`; Authorization: Bearer token;

## GET `GET /api/clubs`

Request: `GET http://localhost:3000/api/clubs?name=Bangkok&me=true&limit=10&start=0`; Authorization: Bearer token; Body: ไม่มี

```json
{
    "data":
    [
        {
            "id":"club-id",
            "creatorId":"user-id",
            "name":"Bangkok Runners",
            "description":"กลุ่มวิ่งในกรุงเทพฯ",
            "profileImage":null,
            "_count":{
                "members":12
            }
        }
    ]
}
```

## ตัวอย่าง GET club ตาม ID

Request: `GET http://localhost:3000/api/clubs/<club-id>`; Authorization: Bearer token; Body: ไม่มี

```json
{
    "data":
    {
        "id":"club-id",
        "creatorId":"user-id",
        "name":"Bangkok Runners",
        "description":"กลุ่มวิ่งในกรุงเทพฯ",
        "bannerImage":null,
        "profileImage":null,
        "joinPolicy":"OPEN",
        "creator":
        {
            "id":"user-id",
            "name":"Ann",
            "email":"ann@example.com",
            "profileImage":null
        },
        "_count":
        {
            "members":12
        },
        "activities":[],
        "memberthis":true
    }
}
```
