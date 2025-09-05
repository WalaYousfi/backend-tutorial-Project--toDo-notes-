import { userModel } from "../../../models/user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
/**
 * find() => return array of objects that complements the criteria given
 * findOne() => object | null , the first object encountered
 * findById() => object | null , the first object encountered with the Id (more preferred than findOne()cause it depends on the Binary search system )
 */

const signUp = async (req, res) => {
  const { name, email, password } = req.body;
  const user = await userModel.findOne({ email });
  if (user) {
    return res.json({ message: "user already exists" });
  } else {
    const hash = bcrypt.hashSync(password, 8); // here we make crypted password after 8 rounds of salt and pepper
    await userModel.insertMany({ name, email, password: hash }); // here we await to get the model for userModel and insert the data and the crypted password
  }
  res.json({ message: "success" });
};

const signIn = async (req, res) => {
  const { email, password } = req.body;
  let user = await userModel.findOne({ email });

  if (user && bcrypt.compareSync(password, user.password)) {
    let token = jwt.sign({ id: user.id, name: user.name }, process.env.SECRET_KEY);
    res.json({ message: "success", token });
  } else {
    res.json({ message: "user not found or password incorrect" });
  }
};

export { signUp, signIn };
