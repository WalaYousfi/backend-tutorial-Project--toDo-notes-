import { notesModel } from "../../../models/note.model.js";
import jwt from "jsonwebtoken";

const addNote = async (req, res) => {
  const { title, desc, createdBy, token } = req.body;

  await notesModel.insertMany({ title, desc, createdBy });
  res.json({ message: "note added succefully" });
};

const updateNote = async (req, res) => {
  const { title, desc, id } = req.body;

  let note = await notesModel.findByIdAndUpdate(
    id,
    {
      title,
      desc,
    },
    { new: true }
  );
  if (!note) return res.json("note not found");

  res.json({ message: "Note updated successfully", note });
};

const deleteNote = async (req, res) => {
  const { id } = req.body;

  let note = await notesModel.findByIdAndDelete(id);

  if (!note) return res.json("note not found");

  res.json({ message: "Note deleted successfully", note });
};

const getAllNotes = async (req, res) => {

  let notes = await notesModel.find({}).populate("createdBy", "name");

  res.json({ message: "success", notes });
};

const getUserNotes = async (req, res) => {
  const { createdBy } = req.params;
  let note = await notesModel.find({ createdBy });

  return res.json({ message: "success", note });
};

export { addNote, updateNote, getUserNotes, deleteNote, getAllNotes };

// add note update + delete + getOneNote or getMany

// method populate
//authentication and authorization : differences
//jwt: jsonwebtoken : method sign and verify: differences
// try using token with one of the methods (getAllNotes)
// middlewares: meaning


/*
mongoose + bcrypt + jsonwebtoken + express => whole skeleton
user + message = models 
user{name, email, password, age, verified}
message{messagetext, receivedId}

age{ number
max: [39, "too old"]

}
name: {type:String, 
required,
minLength: [3, "short"]}


  { timestamps: true } => used for models to keep up with updates 


  sign + add message + get message + auth 


  search dot env
  env variables

*/ 