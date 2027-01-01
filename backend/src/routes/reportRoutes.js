import {Router} from "express";
import {requireAuth,requireRole} from "../middleware/auth.js";
import {listReports,createReport,updateStatus,reportHistory} from "../controllers/reportController.js";
const router=Router();router.get("/",listReports);router.post("/",requireAuth,createReport);router.get("/:id/history",reportHistory);router.patch("/:id/status",requireAuth,requireRole("admin","maintainer"),updateStatus);export default router;
