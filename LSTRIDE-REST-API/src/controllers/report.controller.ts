
import { Request, Response } from "express";
import { getReports } from "../services/report.service";
import { createReport, deleteReport, } from "../services/report.service";

// ฟังก์ชัน: ดึงรายการ Report ทั้งหมด
export const getReportsController = async (req: Request, res: Response) => {
  try {
    const limit = Math.min(Math.max(Math.floor(Number(req.query.limit) || 20), 1), 100);
    const start = Math.max(Math.floor(Number(req.query.start) || 0), 0);

    const reports = await getReports(limit, start);

    return res.status(200).json({
      success: true,
      data: reports,
    });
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

    const report = await createReport(req.user.id, pid as string, reason.trim());

    return res.status(201).json({
      success: true,
      data: report,
    });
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
      success: true,
      message: "Report deleted successfully",
    });
  } catch (error) {
    return handleReportError(res, error, "deleteReportController");
  }
};

//----------------------------------------------------------------------------------------------------------------
// ฟังก์ชัน: จัดการ Error ของ Report
const handleReportError = (res: Response, error: unknown, action: string) => {
  if (error instanceof Error) {
    if (error.message === "POST_NOT_FOUND") {
      return res.status(404).json({ message: "Post not found" });
    }
    if (error.message === "REPORT_NOT_FOUND") {
      return res.status(404).json({ message: "Report not found" });
    }
  }

  console.error(`Error in ${action}:`, error);
  return res.status(500).json({ message: "Internal server error" });
};