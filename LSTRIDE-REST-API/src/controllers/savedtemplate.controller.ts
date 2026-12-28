
import { Request, Response } from "express";
import { handleSavedTemplateError } from "../Error/savedtemplate.controller.error";
import { getSavedTemplates, saveTemplate, unsaveTemplate } from "../services/savedtemplate.service";
import { getPagination } from "../utils/pagination";


// ฟังก์ชัน: ดึง Templates ที่ผู้ใช้บันทึกไว้
export const getSavedTemplatesController = async ( req: Request, res: Response ) => {
  try {
    const userId = req.user!.id;
    const { limit, start } = getPagination(req.query);

    const data = await getSavedTemplates(userId, limit, start);

    return res.status(200).json({ data: data,});
  } catch (error) {
    return handleSavedTemplateError(res, error, "getSavedTemplatesController");
  }
};

// ฟังก์ชัน: บันทึก Template
export const saveTemplateController = async ( req: Request, res: Response ) => {
  try {
    const { tid } = req.params;

    await saveTemplate(req.user!.id, tid as string);
    return res.status(201).json({ message: "Template saved successfully",});
  } catch (error) {
    return handleSavedTemplateError(res, error, "saveTemplateController");
  }
};

// ฟังก์ชัน: ยกเลิกการบันทึก Template
export const unsaveTemplateController = async ( req: Request, res: Response ) => {
  try {
    const userId = req.user!.id;
    const { tid } = req.params;

    await unsaveTemplate(userId, tid as string);
    return res.status(200).json({
      message: "Template removed from saved list",
    });
  } catch (error) {
    return handleSavedTemplateError(res, error, "unsaveTemplateController");
  }
};
