import { Router } from "express";
import { getSystemReport } from "../modules/Reports/reports.controller.js";
import { authenticate } from "../middlewares/authenticate.middleware.js";
import { authorize } from "../middlewares/role.middleware.js";

const ReportsRouter = Router();

ReportsRouter.get("/", authenticate, authorize("admin"), getSystemReport);

export default ReportsRouter;
