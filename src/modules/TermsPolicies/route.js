import express from "express";
import { CreateTermsPolicies, GetAllTermsPolicies, GetTermsPoliciesById, UpdateTermsPoliciesById, DeleteTermsPoliciesById } from "./TermsPolicies.controller.js";

const router = express.Router();

router.post("/", CreateTermsPolicies);
router.get("/", GetAllTermsPolicies);
router.get("/:id", GetTermsPoliciesById);
router.put("/:id", UpdateTermsPoliciesById);
router.delete("/:id", DeleteTermsPoliciesById);

export default router;