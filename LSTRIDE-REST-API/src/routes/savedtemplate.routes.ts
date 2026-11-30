import { Router } from "express";
import { getSavedTemplatesController } from "../controllers/savedtemplate.controller";
import { saveTemplateController, unsaveTemplateController } from "../controllers/savedtemplate.controller";


const router = Router();

router.get(
    "/",
    getSavedTemplatesController
);

router.post(
    "/:tid",
    saveTemplateController
);

router.delete(
    "/:tid",
    unsaveTemplateController
);

export default router;