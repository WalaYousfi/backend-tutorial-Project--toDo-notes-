import express from "express";
import {
  addNote,
  deleteNote,
  getAllNotes,
  getUserNotes,
  updateNote,
} from "./note.controller.js";
import { auth } from "../../middleware/auth.js";

const noteRouter = express.Router();

noteRouter.post("/", addNote);

noteRouter.put("/", updateNote);

noteRouter.delete("/", deleteNote); // static segmentation

noteRouter.get("/", auth, getAllNotes);

noteRouter.get("/:createdBy", getUserNotes); //dynamic segmentation

export default noteRouter;

