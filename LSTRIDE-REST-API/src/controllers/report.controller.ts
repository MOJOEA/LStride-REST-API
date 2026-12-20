
import { Request, Response } from "express";
import { handleReportError } from "../Error/report.controller.error";
import { getReports, createReport, deleteReport } from "../services/report.service";
import { getPagination } from "../utils/pagination";

// ฟังก์ชัน: ดึงรายการ Report ทั้งหมด
export const getReportsController = async (req: Request, res: Response) => {
  try {
    const { limit, start } = getPagination(req.query, { floorLimit: true, floorStart: true });

    const reports = await getReports(limit, start);

    return res.status(200).json({ data: reports,});
  } catch (error) {
    return handleReportError(res, error, "getReportsController");
  }
};

// ฟังก์ชัน: รายงานโพสต์
export const createReportController = async (req: Request, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ message: "Unauthorized" });

    const { pid } = req.params;
    const { reason } = req.body;

    if (typeof reason !== "string" || !reason.trim()) {
      return res.status(400).json({ message: "Reason is required" });
    }

    await createReport(req.user.id, pid as string, reason.trim());

    return res.status(201).json({ message: "Report submitted successfully" });
  } catch (error) {
    return handleReportError(res, error, "createReportController");
  }
};

// ฟังก์ชัน: ลบ Report
export const deleteReportController = async (req: Request, res: Response) => {
  try {
    const { rid } = req.params;
    await deleteReport(rid as string);

    return res.status(200).json({
      message: "Report deleted successfully",
    });
  } catch (error) {
    return handleReportError(res, error, "deleteReportController");
  }
};
