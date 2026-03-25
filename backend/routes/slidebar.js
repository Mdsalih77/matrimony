import express from "express";
import { createSlide, getSlides, getSlideById, deleteSlide ,updateSlide } from "../controllers/slidebarcontrollers.js";

const router = express.Router();

router.post("/", createSlide);
router.get("/", getSlides);
router.get("/:id", getSlideById);
router.put("/:id", updateSlide);
router.delete("/:id", deleteSlide);

export default router;
