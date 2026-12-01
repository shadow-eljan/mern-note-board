import express from "express";
import { createNote, deleteNote, getNotes, getNotesByID, updateNote } from '../controller/notesController.js'
import jwtVerify from "../middleware/jwtChecker.js";

const router = express.Router();
router.use(jwtVerify); // Apply JWT verification middleware to all routes in this router

router.get("/", getNotes);

router.get("/:id", getNotesByID);

router.post("/", createNote);

router.put("/:id", updateNote);

router.delete("/:id", deleteNote);

export default router;
