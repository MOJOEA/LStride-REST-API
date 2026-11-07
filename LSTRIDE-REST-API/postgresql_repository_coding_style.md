# PostgreSQL Repository Coding Style

เอกสารนี้ใช้เป็น Context / Skill สำหรับ ChatGPT ในการเขียนหรือแปลงโค้ดจาก Prisma ORM เป็น PostgreSQL Query ปกติ โดยใช้ TypeScript และรูปแบบ Repository ตามสไตล์ที่ต้องการ

## 1. แนวทางหลัก

- ใช้ PostgreSQL โดยตรง ไม่ใช้ Prisma ORM
- เขียน SQL Query ด้วยตัวเอง และเรียกผ่าน `conn.query()`
- ใช้ TypeScript ตามโครงสร้าง Repository ของโปรเจกต์
- เน้นโค้ดกระชับ อ่านง่าย และดูแลต่อได้
- ไม่สร้าง abstraction มากเกินความจำเป็น
- รวมฟังก์ชันที่มีการทำงานซ้ำกันได้ หากช่วยลดโค้ดโดยไม่เปลี่ยนพฤติกรรม
- ไม่เปลี่ยนโครงสร้างการทำงานเดิมโดยไม่มีเหตุผล

## 2. รูปแบบการเขียนที่ต้องการ

### Import

ใช้รูปแบบ Import ตามโปรเจกต์ เช่น

```ts
import { conn } from "../dbconnect";
```

### การเขียน SQL

ประกาศ SQL แยกไว้ในตัวแปร `query` ก่อนเรียกใช้งาน

```ts
const query = `
  SELECT *
  FROM "club"
  WHERE "id" = $1
`;

const { rows } = await conn.query(query, [clubId]);
```

### การเขียนฟังก์ชัน

- ใช้ `const` กับ Arrow Function
- ใช้ `async/await`
- ตั้งชื่อตัวแปรและฟังก์ชันให้สื่อความหมาย
- ใส่คอมเมนต์เฉพาะเหนือฟังก์ชันหลักที่ Export
- คอมเมนต์ใช้รูปแบบภาษาไทย เช่น `// ฟังก์ชัน: สมัครเข้าร่วมคลับ`
- ไม่ใส่คอมเมนต์ทุกบรรทัด
- ไม่ใช้อีโมจิในโค้ด

ตัวอย่าง:

```ts
// ฟังก์ชัน: ดึงข้อมูลสมาชิกคลับ
export const getClubMembers = async (clubId: string) => {
  const query = `
    SELECT *
    FROM "clubMember"
    WHERE "clubId" = $1
  `;

  const { rows } = await conn.query(query, [clubId]);
  return rows;
};
```

## 3. กฎ PostgreSQL ที่ต้องใช้

ต้องเขียนให้ถูกต้องตาม PostgreSQL และไลบรารีที่โปรเจกต์ใช้งาน

| หัวข้อ | PostgreSQL (`pg`) |
|---|---|
| Parameter | `$1`, `$2`, `$3` |
| Query result | `const { rows } = await conn.query(...)` |
| จำนวนแถวที่เปลี่ยนแปลง | `rowCount` |
| รับ ID หลัง INSERT | `RETURNING "id"` |
| Transaction connection | `const db = await conn.connect()` |
| เริ่ม Transaction | `BEGIN` |
| ยืนยัน Transaction | `COMMIT` |
| ยกเลิก Transaction | `ROLLBACK` |
| คืน Connection | `db.release()` |

ห้ามนำรูปแบบ MySQL มาใช้กับ PostgreSQL เช่น

- ห้ามใช้ `?` เป็น Placeholder
- ห้ามใช้ Backtick ครอบชื่อตารางหรือคอลัมน์
- ห้ามใช้ `insertId`
- ห้ามใช้ `affectedRows`
- ห้ามใช้ `[rows]` กับ `node-postgres` มาตรฐาน

หากโปรเจกต์มี Wrapper ที่ปรับผลลัพธ์ให้เป็นรูปแบบอื่น ต้องตรวจสอบไฟล์เชื่อมต่อฐานข้อมูลก่อน ไม่ควรสมมติรูปแบบผลลัพธ์เอง

## 4. การตั้งชื่อตารางและคอลัมน์

หากฐานข้อมูลสร้างชื่อตารางและคอลัมน์แบบ Case-sensitive ให้ใช้ Double Quote เช่น

```sql
SELECT *
FROM "clubMember"
WHERE "userId" = $1
```

ต้องตรวจสอบชื่อจริงจาก Prisma Schema หรือโครงสร้างฐานข้อมูลก่อนเสมอ เพราะ PostgreSQL จะเปลี่ยนชื่อ Identifier ที่ไม่ครอบด้วย Double Quote ให้เป็นตัวพิมพ์เล็ก

## 5. การใช้ Parameter

ต้องใช้ Parameterized Query เพื่อป้องกัน SQL Injection

```ts
const query = `
  SELECT *
  FROM "user"
  WHERE "email" = $1
`;

const { rows } = await conn.query(query, [email]);
```

ห้ามนำค่าจากผู้ใช้มาต่อ String ใน SQL โดยตรง

สำหรับชื่อตาราง ชื่อคอลัมน์ หรือ ORDER BY ที่ต้องเปลี่ยนตาม Input ให้ใช้ Allowlist เนื่องจากไม่สามารถส่ง Identifier ผ่าน `$1` ได้

## 6. การเขียน INSERT และ UPDATE

ใช้ `RETURNING` เมื่อต้องการข้อมูลหลังบันทึก

```ts
const query = `
  INSERT INTO "clubMember" ("clubId", "userId")
  VALUES ($1, $2)
  RETURNING *
`;

const { rows } = await conn.query(query, [clubId, userId]);
return rows[0];
```

ตัวอย่าง UPDATE

```ts
const query = `
  UPDATE "clubMember"
  SET "status" = $1
  WHERE "id" = $2
  RETURNING *
`;

const { rows } = await conn.query(query, [status, memberId]);
return rows[0];
```

## 7. การใช้ Transaction

เมื่อมีหลาย Query ที่ต้องสำเร็จหรือยกเลิกพร้อมกัน ให้ใช้ Transaction

```ts
const db = await conn.connect();

try {
  await db.query("BEGIN");

  const query = `
    INSERT INTO "clubMember" ("clubId", "userId")
    VALUES ($1, $2)
    RETURNING *
  `;

  const { rows } = await db.query(query, [clubId, userId]);

  await db.query("COMMIT");
  return rows[0];
} catch (error) {
  await db.query("ROLLBACK");
  throw error;
} finally {
  db.release();
}
```

ข้อสำคัญ:
- Query ทั้งหมดภายใน Transaction ต้องใช้ Connection ตัวเดียวกัน (`db`)
- ห้ามใช้ `conn.query()` สลับกับ `db.query()` ระหว่าง Transaction
- ต้องมี `ROLLBACK` เมื่อเกิดข้อผิดพลาด
- ต้องคืน Connection ด้วย `release()` เสมอ

## 8. การแปลงจาก Prisma เป็น PostgreSQL

เมื่อต้องแปลง Prisma Query ให้เป็น SQL ต้องตรวจสอบการทำงานเดิมให้ครบถ้วน เช่น

- `findUnique` / `findFirst` → `SELECT`
- `findMany` → `SELECT`
- `create` → `INSERT`
- `update` → `UPDATE`
- `delete` → `DELETE`
- `count` → `COUNT(*)`
- `aggregate` → Aggregate Function ของ PostgreSQL
- `include` / `select` → JOIN หรือ SELECT เฉพาะคอลัมน์ตามความเหมาะสม
- `$transaction` → PostgreSQL Transaction

อย่าแปลงเพียงให้ SQL ทำงานได้ แต่ต้องรักษาผลลัพธ์และพฤติกรรมเดิมด้วย

## 9. สิ่งที่ต้องรักษาเมื่อแปลงโค้ด

ต้องรักษาสิ่งต่อไปนี้ให้เหมือนโค้ด Prisma เดิมทุกประการ เว้นแต่ผู้ใช้สั่งให้เปลี่ยน

1. Business Logic และลำดับการทำงาน
2. Validation และลำดับการตรวจสอบ
3. Error Code และ Error Message
4. Response Object และ Return Value
5. HTTP Status Code หากเกี่ยวข้องกับ Controller
6. เงื่อนไขการค้นหาและการกรองข้อมูล
7. Pagination และ Sorting
8. CRUD ทุกประเภท
9. การบันทึกประวัติหรือ History
10. Transaction และ Rollback
11. การจัดการ NULL และ JSON / JSONB
12. Enum และ Date / Timestamp
13. Default Value และ Constraint
14. พฤติกรรม Foreign Key และ Cascade

หาก Prisma เคยจัดการค่าให้อัตโนมัติ เช่น UUID, `@updatedAt`, Default Value หรือ Enum ต้องตรวจสอบและเขียนให้ PostgreSQL ทำงานเทียบเท่ากัน

## 10. รูปแบบโค้ดที่ชอบ

- โค้ดกระชับ ไม่เยิ่นเย้อ
- ไม่เว้นบรรทัดมากเกินไป
- ไม่แยก SQL ออกเป็นฟังก์ชันย่อยโดยไม่จำเป็น
- ไม่สร้าง Helper ซ้ำซ้อน
- หากมี Logic ซ้ำกันหลายจุด สามารถรวมเป็น Helper ได้
- ให้ความสำคัญกับความอ่านง่ายและการแก้ไขในอนาคต
- หากขอไฟล์เต็ม ต้องส่งโค้ดครบทั้งไฟล์ ไม่ส่งเฉพาะส่วนที่แก้ไข

## 11. สิ่งที่ ChatGPT ต้องตรวจสอบก่อนเขียนโค้ด

ก่อนแปลง Prisma เป็น PostgreSQL ควรตรวจสอบ:

1. โค้ดต้นฉบับทั้งหมด
2. Prisma Schema ที่เกี่ยวข้อง
3. ชื่อตารางและคอลัมน์จริง
4. ชนิดข้อมูลและ Default Value
5. ไฟล์เชื่อมต่อฐานข้อมูล เช่น `dbconnect`
6. Library ที่ใช้เชื่อมต่อ PostgreSQL
7. โครงสร้าง Repository และรูปแบบ Error Handling เดิม

หากข้อมูลไม่เพียงพอ ให้ถามหรือขอไฟล์ที่จำเป็นก่อน ห้ามเดาโครงสร้างฐานข้อมูลหรือสมมติพฤติกรรมที่ไม่มีในโค้ด

## 12. ข้อกำหนดสำคัญที่สุด

เป้าหมายคือ **แปลงจาก Prisma ORM เป็น PostgreSQL Query ปกติ โดยคงพฤติกรรมเดิมทั้งหมด และเขียนตามสไตล์ Repository ที่กระชับและอ่านง่าย**

ไม่ควรปรับปรุง Logic หรือเปลี่ยนพฤติกรรมเดิมเอง แม้จะเห็นว่าสามารถทำให้สั้นลงได้ก็ตาม เว้นแต่ผู้ใช้อนุญาตโดยตรง
