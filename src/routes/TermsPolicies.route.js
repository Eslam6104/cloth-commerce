import express from "express";
import { createTermsPolicies, 
GetTermsPolicies, 
     GetTermsPoliciesById,
      UpdateTermsPolicies, 
      DeleteTermsPolicies } 
      from "../modules/TermsPolicies/TermsPolicies.controller.js";
import { authenticate } from "../middlewares/authenticate.middleware.js";
import { authorize } from "../middlewares/role.middleware.js";
const TermpolicyRouter = express.Router();

TermpolicyRouter.post("/", authenticate, authorize("admin"), createTermsPolicies);
TermpolicyRouter.get("/", GetTermsPolicies);
TermpolicyRouter.get("/:id", GetTermsPoliciesById);
TermpolicyRouter.put("/:id", authenticate, authorize("admin"), UpdateTermsPolicies);
TermpolicyRouter.delete("/:id", authenticate, authorize("admin"), DeleteTermsPolicies);

export default TermpolicyRouter;
