const Registration = require('../models/Registration');

// Submit Registration
exports.registerForEvent = async (req, res) => {
  try {
    const { eventId } = req.body;
    const userId = req.user.id; // Extracted from auth middleware

    // Check if already registered
    const existing = await Registration.findOne({ user: userId, event: eventId });
    if (existing) {
      return res.status(400).json({ message: 'Already registered for this event' });
    }

    const registration = await Registration.create({ user: userId, event: eventId });
    res.status(201).json({ message: 'Registration successful', registration });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get User Registrations
exports.getUserRegistrations = async (req, res) => {
  try {
    const userId = req.user.id;
    // Populate replaces event ID with actual event details
    const registrations = await Registration.find({ user: userId, status: 'registered' })
      .populate('event');
    
    res.status(200).json(registrations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Cancel Registration
exports.cancelRegistration = async (req, res) => {
  try {
    const registrationId = req.params.id;
    const userId = req.user.id;

    // Ensure the registration belongs to the requesting user before canceling
    const registration = await Registration.findOneAndDelete({ 
      _id: registrationId, 
      user: userId 
    });

    if (!registration) {
      return res.status(404).json({ message: 'Registration not found or unauthorized' });
    }

    res.status(200).json({ message: 'Registration canceled successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
