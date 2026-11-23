# LStride-REST-API

npm install

npm install express cors

npm install -D @types/cors

npm install bcrypt

npm install -D @types/bcrypt

npm install jsonwebtoken

npm install -D @types/jsonwebtoken

npm list express cors bcrypt jsonwebtoken @prisma/client

npx prisma generate
npx prisma migrate deploy

# LStride REST API

ระบบ Backend REST API สำหรับโปรเจกต์ LStride พัฒนาด้วย Node.js, TypeScript, Prisma และ PostgreSQL

---

## เทคโนโลยีที่ใช้ (Tech Stack)
* **Runtime & Language:** Node.js, TypeScript
* **ORM:** Prisma
* **Database:** PostgreSQL 17
* **Database Management:** pgAdmin 4
* **Containerization:** Docker & Docker Compose

---

## สิ่งที่ต้องเตรียมก่อนเริ่ม (Prerequisites)
* [Node.js](https://nodejs.org) (แนะนำเวอร์ชัน 22 ขึ้นไป)
* [Docker Desktop](https://docker.com) (เปิดโปรแกรมทิ้งไว้ก่อนเริ่มรันคำสั่ง)

---

## ขั้นตอนการติดตั้งและรันโปรเจกต์ (Getting Started)

### 1. ติดตั้งแพ็กเกจ (Dependencies)
```bash
npm install
```

### 2. ตั้งค่า Environment Variables
คัดลอกไฟล์ตัวอย่างเพื่อสร้างไฟล์ `.env`:
* **Windows (CMD / PowerShell):**
  ```bash
  copy .env.example .env
  ```
* **macOS / Linux / Git Bash:**
  ```bash
  cp .env.example .env
  ```

เปิดไฟล์ `.env` และตรวจสอบการเชื่อมต่อฐานข้อมูลให้ตรงกับ Docker Compose:
```env
DATABASE_URL="postgresql://lstride:lstride_password@localhost:5432/lstride?schema=public"
```

### 3. เปิดใช้งานฐานข้อมูลด้วย Docker
```bash
# สร้างและเปิดใช้งาน Container ในพื้นหลัง
docker compose up -d

# ตรวจสอบสถานะ Container (ควรขึ้นสถานะ Up ทั้ง postgres และ pgadmin)
docker compose ps
```

## การเข้าใช้งาน pgAdmin (จัดการฐานข้อมูลผ่านเว็บ)

สามารถเปิดเบราว์เซอร์เพื่อดูข้อมูลในตารางได้ที่: **http://localhost:5050**

### ข้อมูลเข้าสู่ระบบหน้าเว็บ (pgAdmin Login)

| หัวข้อ | ข้อมูล |
| :--- | :--- |
| **Email** | `admin@lstride.com` |
| **Password** | `admin_password` |

### ข้อมูลสำหรับเชื่อมต่อ Database (Add New Server)
เมื่อเข้าสู่ระบบ pgAdmin แล้ว ให้กด **Add New Server** และกรอกข้อมูลในแท็บ **Connection** ดังนี้:

| หัวข้อ | ค่าที่ต้องกรอก | หมายเหตุ |
| :--- | :--- | :--- |
| **Host name / address** | `postgres` | *ใช้ชื่อ Service ใน Docker แทน localhost* |
| **Port** | `5432` | |
| **Maintenance database** | `lstride` | |
| **Username** | `lstride` | |
| **Password** | `lstride_password` | |

---

### 4. ติดตั้งตารางฐานข้อมูล (Database Schema)
เลือกใช้คำสั่งใดคำสั่งหนึ่งตามความเหมาะสม:
* **แบบอัปเดตตารางด่วน (ไม่สร้างไฟล์ Migration) (แนะนำ):**
  ```bash
  npx prisma db push
  npx prisma generate
  ```
* **แบบเก็บประวัติ Migration:**
  ```bash
  npx prisma migrate dev
  ```

### 5. เพิ่มข้อมูลเริ่มต้น (Seed Data)
```bash
npm run seed
```

### 6. รันเซิร์ฟเวอร์ (Start Development Server)
```bash
npm run dev
```

---

## คำสั่งที่มีประโยชน์เพิ่มเติม (Useful Commands)

| คำสั่ง | คำอธิบาย |
| :--- | :--- |
| `docker compose down` | หยุดการทำงานและปิด Container (ข้อมูลใน DB ยังอยู่ครบ) |
| `docker compose down -v` | ปิด Container **พร้อมลบข้อมูลทั้งหมดในฐานข้อมูล** (ใช้เมื่อต้องการล้าง DB ใหม่) |
| `docker compose logs -f` | ดู Log การทำงานของฐานข้อมูลแบบ Real-time |
| `npx prisma studio` | เปิดหน้าเว็บจัดการข้อมูลของ Prisma ขึ้นมาดูอย่างรวดเร็ว |
