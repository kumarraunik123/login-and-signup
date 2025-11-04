import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: true,
  }, 

  lastName: {
    type: String,
    required: true,
  },

  email: {
    type: String,
    required: true,
    unique: true,
  },

  password: {
    type: String,
    required: true,
  },

  resetToken: String,
  resetTokenExpire: Date
});

// ✅ use PascalCase for model name (best practice)
const User = mongoose.model("User", userSchema);

export default User;  
