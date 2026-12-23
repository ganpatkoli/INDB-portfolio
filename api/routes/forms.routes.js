import { Router } from "express";
import { submitUnifiedForm } from "../controllers/forms.controller.js";

const router = Router();
router.post("/forms", submitUnifiedForm);

export default router;
