import express from "express";
import { dbConnection } from "./databases/dbConnections.js";
import userRouter from "./src/modules/user/user.routes.js";
import noteRouter from "./src/modules/notes/note.routes.js";
const app = express();
const port = 3000;
app.use(express.json());

app.use(userRouter);
app.use("/notes", noteRouter);

app.get("/", (req, res) => res.send("Hello World!"));

dbConnection();
app.listen(port, () => console.log(`Example app listening on port ${port}!`));
