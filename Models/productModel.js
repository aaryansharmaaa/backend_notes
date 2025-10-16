const mongoose = require("mongoose");
const { Schema } = mongoose;

const productSchema = new Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  rating: { type: Number, min: [0,"wrong min rating"], max: [5,"Wrong max rating"] },
  brand: { type: String },
  category: { type: String },
  thumbnail: { type: String },
  images: [String],
});