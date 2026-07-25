const express = require('express');
const router = express.Router();
const { 
  getEvents, 
  getEventById 
} = require('../controllers/eventController');

// @route   GET /api/events
// @desc    Get list of all events
// @access  Public
router.get('/', getEvents);

// @route   GET /api/events/:id
// @desc    Get single event details
// @access  Public
router.get('/:id', getEventById);

module.exports = router;
