import { prisma } from "../lib/prisma";
import { exerciseSummarySelect } from "../model/exercise.model";

const getGeminiResponse = async (parts: Record<string, unknown>[]) => {
  const apiKey = process.env.GEMINI_API_KEY;
  const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
  if (!apiKey) throw new Error("GEMINI_API_KEY_NOT_CONFIGURED");

  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ contents: [{ role: "user", parts }] }),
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

export const findExercisesFromEquipmentImage = async (image: Express.Multer.File) => {
  const exercises = await prisma.exercise.findMany({
    select: { ...exerciseSummarySelect, equipment: true },
    orderBy: { name: "asc" },
  });
  if (!exercises.length) return [];

  const text = await getGeminiResponse([
    {
      text: `ดูภาพเครื่องออกกำลังกาย แล้วเลือกท่าจากรายการที่สามารถเล่นกับเครื่องในภาพได้จริง ตอบเป็น JSON array ของ id เท่านั้น เช่น ["id1","id2"] ห้ามสร้าง id เอง\nรายการท่า: ${JSON.stringify(exercises.map(({ id, name, equipment, primaryMuscles, category }) => ({ id, name, equipment, primaryMuscles, category })))}`,
    },
    { inline_data: { mime_type: image.mimetype, data: image.buffer.toString("base64") } },
  ]);

  const ids = JSON.parse(text.replace(/^```(?:json)?\s*|\s*```$/g, ""));
  if (!Array.isArray(ids)) throw new Error("GEMINI_INVALID_EXERCISE_RESPONSE");
  const matchingIds = new Set(ids.filter((id): id is string => typeof id === "string"));
  return exercises.filter(({ id }) => matchingIds.has(id)).map(({ equipment: _equipment, ...exercise }) => exercise);
};
