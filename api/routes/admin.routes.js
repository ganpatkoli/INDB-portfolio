import { Router } from "express";
import { getMe, login, logout } from "../controllers/admin-auth.controller.js";
import {
  createItem,
  deleteItem,
  listCollection,
  updateItem,
} from "../controllers/admin-content.controller.js";
import {
  deleteMedia,
  listMedia,
  uploadMedia,
} from "../controllers/admin-media.controller.js";
import { getOverview } from "../controllers/admin-overview.controller.js";
import { listSettings, upsertSetting } from "../controllers/admin-settings.controller.js";
import { createSubmissionHandlers } from "../controllers/admin-submissions.controller.js";
import { deleteApplication, downloadCv } from "../controllers/staffing.controller.js";
import { requireAdmin } from "../middleware/auth.js";
import { uploadImage } from "../middleware/upload.js";

const router = Router();

const enquiries = createSubmissionHandlers("enquiries");
const bookings = createSubmissionHandlers("bookings");
const subscribers = createSubmissionHandlers("subscribers");
const requirements = createSubmissionHandlers("requirements");
const applications = createSubmissionHandlers("applications");

// Public admin auth endpoints
router.post("/login", login);
router.post("/logout", requireAdmin, logout);
router.get("/me", requireAdmin, getMe);

// Protected admin endpoints
router.use(requireAdmin);
router.get("/overview", getOverview);

router.get("/content/:collection", listCollection);
router.post("/content/:collection", createItem);
router.put("/content/:collection/:id", updateItem);
router.delete("/content/:collection/:id", deleteItem);

router.get("/settings", listSettings);
router.put("/settings/:key", upsertSetting);

router.get("/media", listMedia);
router.post("/media", uploadImage.single("file"), uploadMedia);
router.delete("/media/:id", deleteMedia);

router.get("/enquiries", enquiries.list);
router.put("/enquiries/:id/status", enquiries.updateStatus);
router.delete("/enquiries/:id", enquiries.remove);

router.get("/bookings", bookings.list);
router.put("/bookings/:id/status", bookings.updateStatus);
router.delete("/bookings/:id", bookings.remove);

router.get("/subscribers", subscribers.list);
router.delete("/subscribers/:id", subscribers.remove);

router.get("/requirements", requirements.list);
router.put("/requirements/:id/status", requirements.updateStatus);
router.delete("/requirements/:id", requirements.remove);

router.get("/applications", applications.list);
router.put("/applications/:id/status", applications.updateStatus);
router.get("/applications/:id/cv", downloadCv);
router.delete("/applications/:id", deleteApplication);

export default router;
