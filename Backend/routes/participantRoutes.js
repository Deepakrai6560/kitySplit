import express from "express";
import { getParticipants, addParticipant } from "../controllers/participantController.js";

const router = express.Router();

router.get("/", getParticipants);
router.post("/", addParticipant);

export default router;
