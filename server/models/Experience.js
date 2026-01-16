const mongoose = require('mongoose');

const experienceSchema = mongoose.Schema({
  role: { type: String, required: true },
  company: { type: String, required: true },
  date: { type: String, required: true },
  description: { type: String, required: true },
  tech: { type: [String], default: [] } // Array of strings
}, { timestamps: true });

module.exports = mongoose.model('Experience', experienceSchema);