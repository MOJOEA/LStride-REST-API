# Activity History API

ทุกเส้นทางต้องใช้ `Authorization: Bearer <token>` · Base URL: `http://localhost:3000`

## บันทึก activity

`POST /api/activity-history`

Request (`application/json`):

```json
[{"exerciseId":"<id>","sets":3,"reps":10,"weight":20}]
```

Success response (`201`):

```json
{"message":"Activity histories created successfully"}
```

Body ต้องเป็น array ที่ไม่ว่าง; `exerciseId` เป็น string ไม่ว่าง, `sets` และ `reps` เป็นจำนวนเต็มมากกว่า 0, `weight` เป็นเลขตั้งแต่ 0 ขึ้นไปหรือ `null`.

## Postman

Request: `POST http://localhost:3000/api/activity-history`; Authorization: Bearer token; Body (`application/json`):

```json
[{"exerciseId":"exercise-id","sets":3,"reps":10,"weight":20}]
```

Success response (`201`):

```json
{"message":"Activity histories created successfully"}
```
