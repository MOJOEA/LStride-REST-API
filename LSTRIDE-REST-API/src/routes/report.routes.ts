import { Router } from "express";
import { getReportsController, createReportController, deleteReportController } from "../controllers/report.controller";
import { requireAdmin } from "../middleware/requireAdmin.middleware";


const router = Router();

router.get("/", requireAdmin, getReportsController);
router.post("/:pid", createReportController);
router.delete("/:pid", deleteReportController);

export default router;
