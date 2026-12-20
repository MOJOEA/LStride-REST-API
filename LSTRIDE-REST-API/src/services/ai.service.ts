import { prisma } from "../lib/prisma";
import { exerciseSummarySelect } from "../model/exercise.model";

const getGeminiResponse = async (parts: Record<string, unknown>[], jsonResponse = false) => {
  const apiKey = process.env.GEMINI_API_KEY;
  const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
  if (!apiKey) throw new Error("GEMINI_API_KEY_NOT_CONFIGURED");

  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ role: "user", parts }],
      ...(jsonResponse && { generationConfig: { responseMimeType: "application/json" } }),
    }),
  });
  const result = await response.json() as {
    candidates?: { content?: { parts?: { text?: string }[] } }[];
    error?: { message?: string };
  };

  if (!response.ok) throw new Error(result.error?.message || "GEMINI_REQUEST_FAILED");
  const text = result.candidates?.[0]?.content?.parts?.map(({ text }) => text || "").join("").trim();
  if (!text) throw new Error("GEMINI_EMPTY_RESPONSE");
  return text;
};

export const askExerciseAssistant = (message: string) => getGeminiResponse([{
  text: `คุณคือผู้ช่วยให้คำแนะนำด้านการออกกำลังกาย ตอบเป็นภาษาไทยอย่างเป็นมิตร กระชับ และเน้นคำแนะนำที่ปลอดภัย หากข้อมูลไม่พอให้ถามเพิ่ม ห้ามวินิจฉัยโรคหรือแนะนำให้ฝืนเมื่อมีอาการบาดเจ็บ\n\nข้อความจากผู้ใช้: ${message}`,
}]);

export const translateEnglishToThai = async (text: string) => {
  const apiKey = process.env.GOOGLE_TRANSLATE_API_KEY;
  if (!apiKey) throw new Error("GOOGLE_TRANSLATE_API_KEY_NOT_CONFIGURED");

  const response = await fetch(`https://translation.googleapis.com/language/translate/v2?key=${apiKey}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ q: text, source: "en", target: "th", format: "text" }),
  });
  const result = await response.json() as {
    data?: { translations?: { translatedText: string }[] };
    error?: { message?: string };
  };

  if (!response.ok) throw new Error(result.error?.message || "GOOGLE_TRANSLATE_REQUEST_FAILED");
  const translatedText = result.data?.translations?.[0]?.translatedText;
  if (!translatedText) throw new Error("GOOGLE_TRANSLATE_EMPTY_RESPONSE");
  return translatedText;
};

export const findExercisesFromEquipmentImage = async (image: Express.Multer.File) => {
  const equipmentRows = await prisma.exercise.findMany({
    where: { equipment: { not: null } },
    distinct: ["equipment"],
    select: { equipment: true },
    orderBy: { equipment: "asc" },
  });
  const equipmentOptions = equipmentRows.flatMap(({ equipment }) => equipment ? [equipment] : []);
  if (!equipmentOptions.length) return [];

  const imagePart = { inline_data: { mime_type: image.mimetype, data: image.buffer.toString("base64") } };
  const equipmentResponse = await getGeminiResponse([
    {
      text: `ระบุชนิดอุปกรณ์ออกกำลังกายที่เห็นในภาพ เลือกเฉพาะค่าจากรายการนี้ที่ตรงกันหรือใช้เล่นกับเครื่องในภาพได้ ตอบ JSON รูปแบบ {"equipment":["ค่าจากรายการ"]} คัดลอกค่าให้ตรงทุกตัว ห้ามแต่งค่าใหม่ หากระบุไม่ได้ให้คืน array ว่าง\nรายการอุปกรณ์: ${JSON.stringify(equipmentOptions)}`,
    },
    imagePart,
  ], true);

  const parsedEquipment = JSON.parse(equipmentResponse) as { equipment?: unknown };
  if (!Array.isArray(parsedEquipment.equipment)) throw new Error("GEMINI_INVALID_EQUIPMENT_RESPONSE");
  const equipmentByKey = new Map(equipmentOptions.map((value) => [value.toLocaleLowerCase(), value]));
  const equipment = [...new Set(parsedEquipment.equipment.flatMap((value) => {
    if (typeof value !== "string") return [];
    const match = equipmentByKey.get(value.toLocaleLowerCase());
    return match ? [match] : [];
  }))];
  if (!equipment.length) return [];

  const candidates = await prisma.exercise.findMany({
    where: { equipment: { in: equipment } },
    select: { ...exerciseSummarySelect, equipment: true },
    orderBy: { name: "asc" },
  });
  if (!candidates.length) return [];

  const exerciseResponse = await getGeminiResponse([
    {
      text: `จากรายการท่าด้านล่าง เลือกท่าที่เล่นกับอุปกรณ์ในภาพได้จริง ตอบ JSON รูปแบบ {"ids":["id1","id2"]} ใช้เฉพาะ id ในรายการ ห้ามสร้าง id เอง และคืนไม่เกิน 30 ท่า\nอุปกรณ์ที่ระบุได้: ${JSON.stringify(equipment)}\nรายการท่า: ${JSON.stringify(candidates.map(({ id, name, primaryMuscles, category }) => ({ id, name, primaryMuscles, category })))}`,
    },
    imagePart,
  ], true);

  const parsedExercises = JSON.parse(exerciseResponse) as { ids?: unknown };
  if (!Array.isArray(parsedExercises.ids)) throw new Error("GEMINI_INVALID_EXERCISE_RESPONSE");
  const matchingIds = new Set(parsedExercises.ids.filter((id): id is string => typeof id === "string"));
  return candidates.filter(({ id }) => matchingIds.has(id)).map(({ equipment: _equipment, ...exercise }) => exercise);
};
