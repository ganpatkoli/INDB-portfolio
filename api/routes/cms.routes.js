import { Router } from "express";
import {
  getAllSettings,
  getBookedSlots,
  getCollection,
  getCollectionItem,
  getSettingByKey,
} from "../controllers/cms.controller.js";
import {
  submitBooking,
  submitEnquiry,
  submitSubscriber,
} from "../controllers/forms.controller.js";

const router = Router();

router.get("/cms-settings", getAllSettings);
router.get("/cms/settings", getAllSettings);
router.get("/cms/settings/:key", getSettingByKey);

router.get("/cms/bookings/slots", getBookedSlots);
router.post("/cms/enquiries", submitEnquiry);
router.post("/cms/bookings", submitBooking);
router.post("/cms/subscribers", submitSubscriber);

router.get("/cms/:collection", getCollection);
router.get("/cms/:collection/:slug", getCollectionItem);

export default router;
