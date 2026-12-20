import { Router } from "express";
import { getReportsController } from "../controllers/report.controller";
import { createReportController, deleteReportController } from "../controllers/report.controller";
import { requireAdmin } from "../middleware/requireAdmin.middleware";


const router = Router();

router.get(
    "/",
    requireAdmin,
    getReportsController
);

router.post(
    "/:pid",
    createReportController
);

router.delete(
    "/:rid",
    deleteReportController
);

export default router;