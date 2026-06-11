import express from "express";
import { getallspeakers, createspeakers } from "../controllers/speakerController.js";
const router = express.Router();

router.get("/speakers", getallspeakers);

router.post("/speakers", createspeakers);

export default router;