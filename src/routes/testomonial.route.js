import {CreateTestomonial, GetAllTestomonials, GetTestomonialById, UpdateTestomonial, DeleteTestomonial} from "../modules/Testomonials/Testomonial.controller.js";
import express from "express";
const TestimonialRouter = express.Router();
TestimonialRouter.post("/", CreateTestomonial);
TestimonialRouter.get("/", GetAllTestomonials);
TestimonialRouter.get("/:id", GetTestomonialById);
TestimonialRouter.put("/:id", UpdateTestomonial);
TestimonialRouter.delete("/:id", DeleteTestomonial);
export default TestimonialRouter;