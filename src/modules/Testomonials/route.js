import {CreateTestimonial, GetAllTestimonials, GetTestimonialById, UpdateTestimonialById, DeleteTestimonialById} from "./Testomonials.controller.js";
import express from "express";
const TestimonialRouter = express.Router();
TestimonialRouter.post("/", CreateTestimonial);
TestimonialRouter.get("/", GetAllTestimonials);
TestimonialRouter.get("/:id", GetTestimonialById);
TestimonialRouter.put("/:id", UpdateTestimonialById);
TestimonialRouter.delete("/:id", DeleteTestimonialById);
export default TestimonialRouter;