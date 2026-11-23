import { Router } from "express";
import { getReportsController } from "../controllers/report.controller";
import { createReportController, deleteReportController } from "../controllers/report.controller";


const router = Router();

router.get(
    "/",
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