const express = require('express');
const router = express.Router();
const Contact = require('../models/Contact');

// 1. POST: Save a new message (Public)
router.post('/', async (req, res) => {
  const { name, email, message } = req.body;
  try {
    const newContact = new Contact({ name, email, message });
    const savedMessage = await newContact.save();
    res.status(201).json(savedMessage);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// 2. GET: Read all messages (Admin) <--- THIS IS WHAT WAS MISSING OR NOT LOADED
router.get('/', async (req, res) => {
  try {
    const messages = await Contact.find().sort({ createdAt: -1 });
    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;