const express = require('express');
const router = express.Router();
const Education = require('../models/Education');

// GET All
router.get('/', async (req, res) => {
  const data = await Education.find().sort({ createdAt: -1 });
  res.json(data);
});

// POST New
router.post('/', async (req, res) => {
  try {
    const newEdu = new Education(req.body);
    const saved = await newEdu.save();
    res.status(201).json(saved);
  } catch (err) { res.status(400).json({ message: err.message }); }
});
// UPDATE Education
router.put('/:id', async (req, res) => {
  try {
    const updatedEdu = await Education.findByIdAndUpdate(
      req.params.id, 
      req.body, 
      { new: true }
    );
    res.json(updatedEdu);
  } catch (err) { res.status(400).json({ message: err.message }); }
});

// DELETE
router.delete('/:id', async (req, res) => {
  try {
    await Education.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;