import { GetAllFaqs, GetFaqById, UpdateFaqById, DeleteFaqById} from "./Faq.controller.js";
import express from "express";
const FaqRouter = express.Router();
FaqRouter.get("/", GetAllFaqs);
FaqRouter.get("/:id", GetFaqById);
FaqRouter.put("/:id", UpdateFaqById);
FaqRouter.delete("/:id", DeleteFaqById);
export default FaqRouter;
