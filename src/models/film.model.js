const mongoose = require("mongoose");

const filmSchema = new mongoose.Schema({
  title: { type: String, required: true },
  direction: { type: String, required: true },
  genre: { type: String },
  duration: { type: Number },
  publication_date: { type: String },
});

module.exports = mongoose.model("Film", filmSchema);
