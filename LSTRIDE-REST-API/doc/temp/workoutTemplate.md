# Workout Template API

Base URL: `http://localhost:3000` · ทุกเส้นทางต้องใช้ Bearer token.

| Method | Path ที่เรียก | ใช้ทำอะไร | Query / Path | Body | สำเร็จ |
|---|---|---|---|---|---|
| `GET` | `/api/workout-templates` | ค้นหา template ที่มองเห็นได้ | `name` ค้นหาบางส่วนแบบไม่แยกตัวพิมพ์, `limit` default 20 (1–100), `me=true`, `following=true` | ไม่มี | `200` `{ "data": [...] }` พร้อม `savethis` ต่อรายการ |
| `GET` | `/api/workout-templates/:templateId` | ดู template และท่าฝึก | `templateId` | ไม่มี | `200` `{ "data": { "template":..., "exercise":[...] } }`; template มี `savethis` |
| `POST` | `/api/workout-templates` | สร้าง template | ไม่มี | JSON `{ "name":"...", "description":"...", "visibility":"PUBLIC" }` | `201` `{ "data": <template> }` |
| `PUT` | `/api/workout-templates/:id` | แก้ template ของเจ้าของ | `id` = template ID | JSON ต้องมี `name`, `description`, `visibility` | `200` `{ "message":"Workout template updated successfully" }` |
| `DELETE` | `/api/workout-templates/:id` | ลบ template ของเจ้าของ | `id` = template ID | ไม่มี | `200` `{ "message":"Workout template deleted successfully" }` |

ตัวอย่างเต็ม: `GET http://localhost:3000/api/workout-templates?name=beginner&following=true&limit=20`. GET รายการค้นหาชื่อแบบ contains ไม่แยกตัวพิมพ์; ทั้งสองเส้นทางใช้ status `200` และครอบผลลัพธ์ด้วย `data`; รายการส่ง array ส่วนการอ่านตาม ID ส่ง object ที่มี `template` และ `exercise`. ห้ามตั้ง `me=true` และ `following=true` พร้อมกัน (`400`). สร้างไม่ส่ง visibility จะใช้ PUBLIC; แก้ไข/ลบได้เฉพาะเจ้าของ.

## Request และ Success response

## POST `POST /api/workout-templates`

Method/URL: `POST http://localhost:3000/api/workout-templates`; Authorization: Bearer token; Body (`application/json`):

```json
{
    "name":"เริ่มต้นออกกำลังกาย",
    "description":"ฝึกทั้งตัว 3 วันต่อสัปดาห์",
    "visibility":"PUBLIC"
}
```
## PUT `PUT /api/workout-templates/:id`

Method/URL: `PUT http://localhost:3000/api/workout-templates/<template-id>`; Authorization: Bearer token; Body (`application/json`):

```json
{
    "name":"เริ่มต้นออกกำลังกาย แก้ไข",
    "description":"ฝึกทั้งตัว 3 วันต่อสัปดาห์ แก้ไข",
    "visibility":"PUBLIC"
}
```
## DELETE `DELETE /api/workout-templates/:id`

Method/URL: `DELETE http://localhost:3000/api/workout-templates/<template-id>`; Authorization: Bearer token;

## GET `GET /api/workout-templates`

Request: `GET http://localhost:3000/api/workout-templates?name=beginner&limit=20&me=true`; Authorization: Bearer token; Body: ไม่มี

Success response (`200`):

```json
{
    "data":
        [
            {
                "id":"template-id",
                "name":"เริ่มต้นออกกำลังกาย",
                "description":"ฝึกทั้งตัว",
                "visibility":"PUBLIC",
                "createdAt":"2026-12-20T10:00:00.000Z",
                "updatedAt":"2026-12-20T10:00:00.000Z",
                "creator":
                    {
                        "id":"creator-id",
                        "name":"Ann",
                        "email":"ann@example.com",
                        "profileImage":null
                    },
                "exerciseCount":1,
                "savethis":null
            }
        ]
    }
```

## GET `GET /api/workout-templates/:id`

Request: `GET http://localhost:3000/api/workout-templates/<template-id>`; Authorization: Bearer token; Body: ไม่มี

Success response (`200`):

```json
{
    "data":
        {
        "template":
            {
                "id":"template-id",
                "name":"เริ่มต้นออกกำลังกาย",
                "description":"ฝึกทั้งตัว",
                "visibility":"PUBLIC",
                "createdAt":"2026-12-20T10:00:00.000Z",
                "updatedAt":"2026-12-20T10:00:00.000Z",
                "creator":
                    {
                        "id":"creator-id",
                        "name":"Ann",
                        "email":"ann@example.com",
                        "profileImage":null
                    },
                "exerciseCount":1,
                "savethis":null
            },
        "exercise":
            [
                {
                    "id":"detail-id",
                    "templateId":"template-id",
                    "exerciseId":"exercise-id",
                    "sets":3,
                    "reps":10,
                    "weight":20,
                    "name":"Dumbbell Squat",
                    "level":"beginner",
                    "instructions":["Squat with control."],
                    "images":[]
                }
            ]
        }
    }
```
