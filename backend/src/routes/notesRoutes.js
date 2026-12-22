import express from 'express';
import { 
    updateNote,
    createNote,
    getAllNotes,
    getNoteById,
    deleteNote 
} from '../controllers/notesController.js';

const router = express.Router();

export default router;

router.get("/", getAllNotes);
router.get("/:id", getNoteById);

router.post("/", createNote);

router.put("/:id", updateNote);

router.delete("/:id", deleteNote);
