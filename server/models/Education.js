const mongoose = require('mongoose');

const educationSchema = mongoose.Schema({
  degree: { type: String, required: true },
  school: { type: String, required: true },
  date: { type: String, required: true },
  grade: { type: String, required: true }, // e.g., "90.4%" or "CGPA 8.5"
}, { timestamps: true });

module.exports = mongoose.model('Education', educationSchema);