import { Router } from "express";
import { getSavedTemplatesController, saveTemplateController, unsaveTemplateController } from "../controllers/savedtemplate.controller";


const router = Router();

router.get("/", getSavedTemplatesController);
router.post("/:tid", saveTemplateController);
router.delete("/:tid", unsaveTemplateController);

export default router;
