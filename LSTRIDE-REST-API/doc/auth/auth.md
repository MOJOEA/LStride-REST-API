# Auth API

Base URL: `http://localhost:3000` · register, login และ Google ไม่ต้องใช้ token; logout ต้องใช้ `Authorization: Bearer <token>`.

## สมัครสมาชิก

`POST /api/auth/register`

Request (`application/json`):

```json
{
  "name": "ชื่อ",
  "gender": "...",
  "email": "user@example.com",
  "password": "อย่างน้อย 8 ตัว"
}
```

Success response (`201`):

```json
{
  "data": {
    "id": "...",
    "user": {
      "id": "...",
      "name": "ชื่อ",
      "gender": "...",
      "email": "user@example.com",
      "profileImage": null,
      "role": "USER"
    },
    "accessToken": "...",
    "customtoken": "..."
  }
}
```

## เข้าสู่ระบบด้วยอีเมล

`POST /api/auth/login`

Request (`application/json`):

```json
{
  "email": "user@example.com",
  "password": "...",
  "fcmtoken": "<optional>"
}
```

Success response (`200`):

```json
{
  "data": {
    "id": "...",
    "user": {
      "id": "...",
      "name": "ชื่อ",
      "email": "user@example.com",
      "profileImage": null,
      "role": "USER"
    },
    "accessToken": "...",
    "customtoken": "..."
  }
}
```

## เข้าสู่ระบบ/สมัครสมาชิกด้วย Google

`POST /api/auth/google`

Request (`application/json`):

```json
{
  "idToken": "<Google ID token>",
  "fcmtoken": "<optional>"
}
```

Success response (`200`): รูปแบบเดียวกับ login ปกติ รวม `customtoken`.

```json
{
  "data": {
    "id": "...",
    "user": {
      "id": "...",
      "name": "ชื่อ",
      "email": "user@example.com",
      "profileImage": null,
      "role": "USER"
    },
    "accessToken": "...",
    "customtoken": "..."
  }
}
```

## ออกจากระบบ

`POST /api/auth/logout`

Request (`application/json`):

```json
{
  "fcmtoken": "<optional>"
}
```

Success response (`200`):

```json
{
  "message": "Logged out successfully"
}
```

Email ซ้ำตอนสมัครตอบ `409`; ข้อมูลเข้าสู่ระบบไม่ถูกต้องตอบ `401`; บัญชีไม่ active ตอบ `403`.
