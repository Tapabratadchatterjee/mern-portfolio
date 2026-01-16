const express = require('express');
const router = express.Router();
const Project = require('../models/Project');

// @desc    Get all projects
// @route   GET /api/projects
router.get('/', async (req, res) => {
  try {
    const projects = await Project.find();
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Create a new project (Admin only)
// @route   POST /api/projects
router.post('/', async (req, res) => {
  // 1. ADDED 'category' here so we can read it from the form
  const { title, description, techStack, image, liveLink, githubLink, category } = req.body;

  try {
    const newProject = new Project({
      title,
      description,
      techStack, // Expecting an array like ["React", "Node"]
      image,
      liveLink,
      githubLink,
      category // 2. ADDED 'category' here so it gets saved to the database
    });

    const savedProject = await newProject.save();
    res.status(201).json(savedProject);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @desc    Update a project (Admin only)
// @route   PUT /api/projects/:id
router.put('/:id', async (req, res) => {
  // 3. ADDED 'category' here
  const { title, description, techStack, image, liveLink, githubLink, category } = req.body;

  try {
    const project = await Project.findById(req.params.id);

    if (project) {
      project.title = title || project.title;
      project.description = description || project.description;
      project.techStack = techStack || project.techStack;
      project.image = image || project.image;
      project.liveLink = liveLink || project.liveLink;
      project.githubLink = githubLink || project.githubLink;
      
      // 4. IMPORTANT: This line actually updates the category
      project.category = category || project.category;

      const updatedProject = await project.save();
      res.json(updatedProject);
    } else {
      res.status(404).json({ message: 'Project not found' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @desc    Delete a project (Admin only)
// @route   DELETE /api/projects/:id
router.delete('/:id', async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    
    if (project) {
      await project.deleteOne();
      res.json({ message: 'Project removed' });
    } else {
      res.status(404).json({ message: 'Project not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;