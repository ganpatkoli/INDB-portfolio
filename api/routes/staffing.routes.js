import { Router } from "express";
import multer from "multer";
import { submitApplication, submitRequirement } from "../controllers/staffing.controller.js";
import { rateLimit } from "../middleware/rate-limit.js";

const cv = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024, files: 1, fields: 20 },
}).single("cv");

function uploadCv(req, res, next) {
  cv(req, res, (error) => {
    if (!error) return next();
    const message = error.code === "LIMIT_FILE_SIZE" ? "CV must be 5 MB or smaller." : "Upload failed.";
    return res.status(422).json({ ok: false, fieldErrors: { cv: message } });
  });
}

const router = Router();
router.post("/staffing/requirement", rateLimit(), submitRequirement);
router.post("/staffing/apply", rateLimit(), uploadCv, submitApplication);

export default router;
