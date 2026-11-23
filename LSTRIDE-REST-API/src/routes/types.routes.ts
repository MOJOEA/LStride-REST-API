
import { Router } from "express";
import { getTypesController } from "../controllers/types.controller";

const router = Router();

router.get("/", getTypesController);

export default router;
