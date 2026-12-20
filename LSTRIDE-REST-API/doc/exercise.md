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

## Request และ Success response

`GET /api/exercises?name=squat&limit=20` — Request ไม่มี body; Success response (`200`): `{"data":[{"id":"...","name":"...","primaryMuscles":[],"level":"...","category":"...","images":[]}]}`

`GET /api/exercises/:id` — Request ไม่มี body; Success response (`200`): `{"data":{"id":"...","name":"...","force":"...","level":"...","mechanic":"...","equipment":"...","primaryMuscles":[],"secondaryMuscles":[],"instructions":[],"category":"...","images":[]}}`

`POST /api/exercises` — Request (`multipart/form-data`): fields `name`, `level`, `category`, `primaryMuscles`, `secondaryMuscles`, `instructions` (array เป็น JSON string), `force`, `mechanic`, `equipment`; ไฟล์ภาพ field `images`; Success response (`201`): `{"data":{"id":"..."}}`

`PUT /api/exercises/:id` — Request (`multipart/form-data`): ส่ง fields ที่แก้, arrays เป็น JSON string, `existingImages` เป็น JSON string และไฟล์ field `images`; Success response (`200`): `{"message":"Exercise updated successfully"}`

`DELETE /api/exercises/:id` — Request ไม่มี body; Success response (`200`): `{"message":"Exercise deleted successfully"}`

## ตัวอย่าง Postman: สร้างท่า

Method/URL: `POST http://localhost:3000/api/exercises`; Authorization: Bearer token ของ admin; Body: `form-data`

| Key | Type | Value ตัวอย่าง |
|---|---|---|
| `name` | Text | `Dumbbell Squat` |
| `level` | Text | `beginner` |
| `category` | Text | `strength` |
| `primaryMuscles` | Text | `["quadriceps","glutes"]` |
| `secondaryMuscles` | Text | `["hamstrings"]` |
| `instructions` | Text | `["Hold dumbbells at your sides.","Squat with control."]` |
| `images` | File | เลือกภาพ (เพิ่มได้หลายไฟล์ สูงสุด 10) |

Success response (`201`):

```json
{"data":{"id":"exercise-id","name":"Dumbbell Squat","primaryMuscles":["quadriceps","glutes"],"level":"beginner","category":"strength","images":["/uploads/exercises/image.jpg"]}}
```

GET ใช้ `GET /api/exercises?name=squat&limit=20` หรือ `GET /api/exercises/<exercise-id>` และไม่มี body. PUT ใช้ form-data ส่ง fields ที่แก้; DELETE ไม่มี body; ทั้งสองเส้นเป็น admin เท่านั้น.

## GET `GET /api/exercises`

Request: `GET http://localhost:3000/api/exercises?name=squat&limit=20`; Body: ไม่มี

Success response (`200`):

```json
{
  "data": [
    {
      "id": "exercise-id",
      "name": "Dumbbell Squat",
      "primaryMuscles": ["quadriceps", "glutes"],
      "level": "beginner",
      "category": "strength",
      "images": []
    }
  ]
}
```

## GET `GET /api/exercises/:id`

Request: `GET http://localhost:3000/api/exercises/<exercise-id>`; Body: ไม่มี

Success response (`200`):

```json
{
  "data": {
    "id": "exercise-id",
    "name": "Dumbbell Squat",
    "force": "push",
    "level": "beginner",
    "mechanic": "compound",
    "equipment": "dumbbell",
    "primaryMuscles": ["quadriceps"],
    "secondaryMuscles": ["glutes"],
    "instructions": ["Squat with control."],
    "category": "strength",
    "images": []
  }
}
```
