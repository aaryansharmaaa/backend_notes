const mongoose = require("mongoose");

const { Schema } = mongoose;

const UserSchema = new Schema({
  firstName: { type: String,maxLength:16 },
  lastName: { type: String,maxLength:16 },
  age: { type: Number,min:[12,'Age must be more than 12'],max:100 },
  email: { type: String },
  adress: { type: String },
});

exports.Users = mongoose.model("Users", UserSchema);