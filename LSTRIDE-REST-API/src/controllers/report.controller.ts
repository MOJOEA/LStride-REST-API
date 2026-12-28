
import { Request, Response } from "express";
import { handleReportError } from "../Error/report.controller.error";
import { getReports, createReport, deleteReport } from "../services/report.service";
import { getPagination } from "../utils/pagination";
import { ReportStatus, ReportType } from "@prisma/client";

// ฟังก์ชัน: ดึงรายการ Report ทั้งหมด
export const getReportsController = async (req: Request, res: Response) => {
  try {
    const { limit, start } = getPagination(req.query, { floorLimit: true, floorStart: true });
    const { status, type } = req.query;

    if (status !== undefined && (typeof status !== "string" || !Object.values(ReportStatus).includes(status as ReportStatus))) {
      return res.status(400).json({ message: "Invalid report status" });
    }
    if (type !== undefined && (typeof type !== "string" || !Object.values(ReportType).includes(type as ReportType))) {
      return res.status(400).json({ message: "Invalid report type" });
    }

    const reports = await getReports(limit, start, status as ReportStatus | undefined, type as ReportType | undefined);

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
    const { reason, type } = req.body;

    if (typeof reason !== "string" || !reason.trim()) {
      return res.status(400).json({ message: "Reason is required" });
    }

    if (type !== undefined && !Object.values(ReportType).includes(type)) {
      return res.status(400).json({ message: "Invalid report type" });
    }

    await createReport(req.user.id, pid as string, reason.trim(), type ?? ReportType.OTHER);

    return res.status(201).json({ message: "Report submitted successfully" });
  } catch (error) {
    return handleReportError(res, error, "createReportController");
  }
};

// ฟังก์ชัน: ลบ Report
export const deleteReportController = async (req: Request, res: Response) => {
  try {
    await deleteReport(req.user!.id, req.params.pid as string);

    return res.status(200).json({
      message: "Report deleted successfully",
    });
  } catch (error) {
    return handleReportError(res, error, "deleteReportController");
  }
};
