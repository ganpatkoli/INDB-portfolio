import { Router } from "express";
import adminRoutes from "./admin.routes.js";
import cmsRoutes from "./cms.routes.js";
import formsRoutes from "./forms.routes.js";
import healthRoutes from "./health.routes.js";
import staffingRoutes from "./staffing.routes.js";

const router = Router();

router.use(healthRoutes);
router.use(formsRoutes);
router.use(staffingRoutes);
router.use("/admin", adminRoutes);
router.use(cmsRoutes);

export default router;
