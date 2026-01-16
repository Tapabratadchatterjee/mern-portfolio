const mongoose = require('mongoose');

const projectSchema = mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  techStack: { type: [String], required: true },
  image: { type: String, required: true },
  liveLink: { type: String },
  githubLink: { type: String },
  // --- NEW FIELD ADDED HERE ---
  category: { 
    type: String, 
    required: true, 
    enum: ['Full Stack', 'Automation', 'Frontend', 'WordPress', 'Other'], // Allowed values
    default: 'Full Stack'
  }
}, { timestamps: true });

module.exports = mongoose.model('Project', projectSchema);