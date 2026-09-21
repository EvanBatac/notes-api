import express from "express";
import authenticate from "../middleware/auth.js";
import {
  getNotes,
  getNotesById,
  createNote,
  updateNote,
  deleteNote,
} from "../controllers/noteController.js";
const router = express.Router();

router.get("/", authenticate, getNotes);
router.get("/:id", authenticate, getNotesById);
router.post("/", authenticate, createNote);
router.patch("/:id", authenticate, updateNote);
router.delete("/:id", authenticate, deleteNote);

export default router;
