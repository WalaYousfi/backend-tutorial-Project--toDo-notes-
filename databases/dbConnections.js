import mongoose from "mongoose";

export function dbConnection() {
  mongoose
    .connect(
      "mongodb+srv://yousfiwala:lmaoll@blog.wgefoef.mongodb.net/blog-wala"
    )
    .then((result) => {
      console.log("db connected");
    })
    .catch((err) => {
      console.log("db ERROR", err);
    });
}
