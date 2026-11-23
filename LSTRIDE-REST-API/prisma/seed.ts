import fs from "fs";
import path from "path";
import dotenv from "dotenv";
import { parse } from "csv-parse/sync";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

dotenv.config();
const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error("DATABASE_URL is not defined");
}

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

const CSV_PATH = path.join(process.cwd(), "data", "exercises.csv");
const EXERCISES_DIR = path.join(process.cwd(), "uploads", "exercises");

function parseArray(value: string | undefined): string[] {
  if (!value || !value.trim()) return [];
  const text = value.trim();

  try {
    const parsed = JSON.parse(text);
    if (Array.isArray(parsed)) return parsed.map(String);
    return [String(parsed)];
  } catch {
    return text.split(",").map((item) => item.trim()).filter(Boolean);
  }
}

function parseInstructions(value: string | undefined): string[] {
  if (!value || !value.trim()) return [];
  const text = value.trim();

  try {
    const parsed = JSON.parse(text);
    if (Array.isArray(parsed)) return parsed.map(String);
    return [String(parsed)];
  } catch {
    return [text];
  }
}

function getExerciseImages(folderName: string): string[] {
  const exerciseDir = path.join(EXERCISES_DIR, folderName);
  if (!fs.existsSync(exerciseDir)) return [];

  const files = fs.readdirSync(exerciseDir)
    .filter((file) => /\.(jpg|jpeg|png|webp)$/i.test(file))
    .sort((a, b) => {
      const aNumber = parseInt(path.parse(a).name, 10);
      const bNumber = parseInt(path.parse(b).name, 10);

      if (!Number.isNaN(aNumber) && !Number.isNaN(bNumber)) {
        return aNumber - bNumber;
      }
      return a.localeCompare(b);
    });

  return files.map((file) => `/uploads/exercises/${folderName}/${file}`);
}

async function main() {
  console.log("Reading CSV...");
  if (!fs.existsSync(CSV_PATH)) {
    throw new Error(`CSV file not found: ${CSV_PATH}`);
  }

  const csv = fs.readFileSync(CSV_PATH, "utf-8");
  const records = parse(csv, {
    columns: true,
    skip_empty_lines: true,
    bom: true,
    relax_column_count: true,
  }) as Record<string, any>[];

  console.log(`Found ${records.length} exercises`);
  let success = 0;

  for (const row of records) {
    // 1. ใช้ id จาก CSV สำหรับค้นหาโฟลเดอร์รูปภาพเท่านั้น
    const folderName = String(row.id ?? "").trim();
    const name = String(row.name ?? "").trim();

    if (!name) {
      console.warn("Skipping exercise without name");
      continue;
    }

    const images = folderName ? getExerciseImages(folderName) : [];

    // 2. เช็กข้อมูลซ้ำจาก name แทน id (กรณีไม่ได้ตั้ง @unique ที่ name ใน schema)
    const existing = await prisma.exercise.findFirst({
      where: { name },
    });

    const dataPayload = {
      name,
      force: row.force?.trim() || null,
      level: String(row.level ?? "").trim(),
      mechanic: row.mechanic?.trim() || null,
      equipment: row.equipment?.trim() || null,
      primaryMuscles: parseArray(row.primaryMuscles),
      secondaryMuscles: parseArray(row.secondaryMuscles),
      instructions: parseInstructions(row.instructions),
      category: String(row.category ?? "").trim(),
      images,
    };

    if (existing) {
      await prisma.exercise.update({
        where: { id: existing.id },
        data: dataPayload,
      });
    } else {
      // 3. สร้างใหม่โดยไม่ส่ง id เพื่อให้ DB generate อัตโนมัติ (uuid / cuid / autoincrement)
      await prisma.exercise.create({
        data: dataPayload,
      });
    }

    success++;
    console.log(`✓ ${name} (${images.length} images)`);
  }

  console.log(`\nImported ${success}/${records.length} exercises`);
}

main()
  .catch((error) => {
    console.error("\nSeed failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
