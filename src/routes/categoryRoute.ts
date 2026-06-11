import express from "express";
import { getallcategory, createcategory } from "../controllers/categoryController.js";

const router = express.Router();

router.get("/categories", getallcategory);

router.post("/categories", createcategory);

export default router;