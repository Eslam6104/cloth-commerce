import { Router } from "express";
import { createContactMessage, getAllContactMessages, markContactMessageRead, deleteContactMessage } from "../modules/ContactUs/contact.controller.js";
import { authenticate } from "../middlewares/authenticate.middleware.js";
import { authorize } from "../middlewares/role.middleware.js";

const ContactRouter = Router();

ContactRouter.post("/", createContactMessage);
ContactRouter.get("/", authenticate, authorize("admin"), getAllContactMessages);
ContactRouter.patch("/:id/read", authenticate, authorize("admin"), markContactMessageRead);
ContactRouter.delete("/:id", authenticate, authorize("admin"), deleteContactMessage);

export default ContactRouter;
