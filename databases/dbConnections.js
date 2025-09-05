import mongoose from "mongoose";

export function dbConnection() {
  mongoose
    .connect(process.env.DATA_LINK)
    .then((result) => {
      console.log("db connected");
    })
    .catch((err) => {
      console.log("db ERROR", err);
    });
}
