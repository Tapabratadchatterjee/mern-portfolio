const express = require('express');
const router = express.Router();
const Experience = require('../models/Experience');

// GET All
router.get('/', async (req, res) => {
  const data = await Experience.find().sort({ createdAt: -1 });
  res.json(data);
});

// POST New
router.post('/', async (req, res) => {
  try {
    const newExp = new Experience(req.body);
    const saved = await newExp.save();
    res.status(201).json(saved);
  } catch (err) { res.status(400).json({ message: err.message }); }
});

// UPDATE Experience
router.put('/:id', async (req, res) => {
  try {
    const updatedExp = await Experience.findByIdAndUpdate(
      req.params.id, 
      req.body, 
      { new: true } // Return the updated document
    );
    res.json(updatedExp);
  } catch (err) { res.status(400).json({ message: err.message }); }
});

// DELETE
router.delete('/:id', async (req, res) => {
  try {
    await Experience.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;