
import { Request, Response } from "express";
import { getSavedTemplates } from "../services/savedtemplate.service";
import { saveTemplate, unsaveTemplate, } from "../services/savedtemplate.service";


// ฟังก์ชัน: ดึง Templates ที่ผู้ใช้บันทึกไว้
export const getSavedTemplatesController = async ( req: Request, res: Response ) => {
  try {
    const userId = req.user!.id;
    const limit = Math.min(Math.max(Number(req.query.limit) || 20, 1), 100);
    const start = Math.max(Number(req.query.start) || 0, 0);

    const data = await getSavedTemplates(userId, limit, start);

    return res.status(200).json({
      data: data,
    });
  } catch (error) {
    return handleSavedTemplateError(res, error, "getSavedTemplatesController");
  }
};

// ฟังก์ชัน: บันทึก Template
export const saveTemplateController = async ( req: Request, res: Response ) => {
  try {
    const { tid } = req.params;

    const data = await saveTemplate(req.user!.id, tid as string);
    return res.status(201).json({
      message: "Template saved successfully",
    });
  } catch (error) {
    return handleSavedTemplateError(res, error, "saveTemplateController");
  }
};

// ฟังก์ชัน: ยกเลิกการบันทึก Template
export const unsaveTemplateController = async ( req: Request, res: Response ) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const { sid } = req.params;

    await unsaveTemplate(req.user.id, sid as string);
    return res.status(200).json({
      message: "Template removed from saved list",
    });
  } catch (error) {
    return handleSavedTemplateError(res, error, "unsaveTemplateController");
  }
};

//-----------------------------------------------------------------------------------------------------------
// ฟังก์ชัน: จัดการ Error ของ SavedTemplate
const handleSavedTemplateError = ( res: Response, error: unknown, action: string ) => {
  if (error instanceof Error) {
    if (error.message === "TEMPLATE_NOT_FOUND") {
      return res.status(404).json({ message: "Template not found" });
    }

    if (error.message === "TEMPLATE_ALREADY_SAVED") {
      return res.status(409).json({ message: "Template already saved" });
    }

    if (error.message === "SAVED_TEMPLATE_NOT_FOUND") {
      return res.status(404).json({ message: "Saved template not found" });
    }
  }

  console.error(`Error in ${action}:`, error);
  return res.status(500).json({ message: "Internal server error" });
};