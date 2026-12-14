import { CreateFaq, GetAllFaqs, GetFaqById, UpdateFaqById, DeleteFaqById} from "./Faq.controller.js";
import express from "express";
import { authenticate } from "../../middlewares/authenticate.middleware.js";
import { authorize } from "../../middlewares/role.middleware.js";
const FaqRouter = express.Router();

FaqRouter.post("/", authenticate, authorize("admin"), CreateFaq);
FaqRouter.get("/", GetAllFaqs);
FaqRouter.get("/:id", GetFaqById);
FaqRouter.put("/:id", authenticate, authorize("admin"), UpdateFaqById);
FaqRouter.delete("/:id", authenticate, authorize("admin"), DeleteFaqById);
export default FaqRouter;
