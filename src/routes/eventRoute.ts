import express from "express";
import { getallevents, createevents } from "../controllers/eventController.js";

const router = express.Router();

router.get("/events", getallevents);

router.post("/events", createevents);

export default router;