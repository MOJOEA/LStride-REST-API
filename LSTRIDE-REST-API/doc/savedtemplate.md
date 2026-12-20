# Saved Template API

Base URL: `http://localhost:3000` · ต้องใช้ Bearer token; จัดการรายการของผู้ใช้ปัจจุบัน.

| Method | Path ที่เรียก | ใช้ทำอะไร | Query / Path | Body | สำเร็จ |
|---|---|---|---|---|---|
| `GET` | `/api/savedtemplate` | ดู template ที่บันทึก | `limit` default 20 (1–100), `start` default 0 | ไม่มี | `200` `{ "data": [...] }` |
| `POST` | `/api/savedtemplate/:tid` | บันทึก template | `tid` = template ID | ไม่มี | `201` `{ "message":"Template saved successfully" }` |
| `DELETE` | `/api/savedtemplate/:sid` | เอาออกจากรายการบันทึก | `sid` = saved record ID | ไม่มี | `200` `{ "message":"Template removed from saved list" }` |

ตัวอย่างเต็ม: `POST http://localhost:3000/api/savedtemplate/<template-id>`. ผลรายการมี `sid` สำหรับลบ และ `id` สำหรับ template. บันทึกซ้ำหรือไม่พบ ID จะเกิด error.

## Request และ Success response

`GET /api/savedtemplate?limit=20&start=0` — Request ไม่มี body; Success response (`200`): `{"data":[{"sid":"...","id":"<template-id>"}]}`

`POST /api/savedtemplate/:tid` — Request ไม่มี body; Success response (`201`): `{"message":"Template saved successfully"}`

`DELETE /api/savedtemplate/:sid` — Request ไม่มี body; Success response (`200`): `{"message":"Template removed from saved list"}`

## ตัวอย่าง Postman

Request: `POST http://localhost:3000/api/savedtemplate/<template-id>`; Authorization: Bearer token; Body: ไม่มี

Success response (`201`):

```json
{"message":"Template saved successfully"}
```

รายการที่บันทึก: `GET /api/savedtemplate?limit=20&start=0` ไม่มี body และตอบ `{"data":[{"sid":"saved-id","id":"template-id"}]}`. ลบด้วย `DELETE /api/savedtemplate/<saved-id>` ไม่มี body.

## ตัวอย่าง GET saved templates

Request: `GET http://localhost:3000/api/savedtemplate?limit=20&start=0`; Authorization: Bearer token; Body: ไม่มี

Success response (`200`):

```json
{"data":[{"sid":"saved-id","id":"template-id","name":"โปรแกรมฝึก"}]}
```
