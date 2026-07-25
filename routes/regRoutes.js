const express = require('express');
const router = express.Router();
const { 
  registerForEvent, 
  getUserRegistrations, 
  cancelRegistration 
} = require('../controllers/regController');
const { protect } = require('../middleware/auth');

// @route   POST /api/registrations
// @desc    Submit registration form for an event
// @access  Private (User)
router.post('/', protect, registerForEvent);

// @route   GET /api/registrations/my-events
// @desc    Get all active registrations for the logged-in user
// @access  Private (User)
router.get('/my-events', protect, getUserRegistrations);

// @route   DELETE /api/registrations/:id
// @desc    Cancel a specific registration
// @access  Private (User)
router.delete('/:id', protect, cancelRegistration);

module.exports = router;
