import mongoose from "mongoose";

// 👥 User schema define kar rahe hai
const userSchema = new mongoose.Schema({
  email: String,
  password: String,
});

const User = mongoose.model("User", userSchema);
export default User;
