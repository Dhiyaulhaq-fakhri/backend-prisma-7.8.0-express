import express from "express";
import { getalluser, createuser } from "../controllers/userController.js";
const router = express.Router();

router.get("/users", getalluser);

router.post("/users", createuser);

export default router;