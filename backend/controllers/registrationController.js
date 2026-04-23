const Registration = require('../models/Registration');
const Event = require('../models/Event');
const QRCode = require('qrcode');

exports.registerForEvent = async (req, res) => {
  try {
    const { eventId, name, email, department, course, contactNo, group } = req.body;
    const event = await Event.findById(eventId);
    if (!event) return res.status(404).json({ message: 'Event not found' });
    if (event.status !== 'approved') return res.status(400).json({ message: 'Event not approved' });
    if (event.registeredCount >= event.maxSeats) return res.status(400).json({ message: 'Event is full' });

    const alreadyRegistered = await Registration.findOne({ userId: req.user._id, eventId });
    if (alreadyRegistered) return res.status(400).json({ message: 'Already registered' });

    const registration = await Registration.create({
      userId: req.user._id,
      eventId,
      name,
      email,
      department,
      course,
      contactNo,
      group,
      status: 'approved'
    });

    // Generate REAL QR Code with the actual Registration ID
    const qrData = JSON.stringify({
      registrationId: registration._id,
      studentName: name,
      eventName: event.title
    });
    const qrCode = await QRCode.toDataURL(qrData);

    // Save the QR code back to the registration
    registration.qrCode = qrCode;
    await registration.save();

    // Update event count immediately
    await Event.findByIdAndUpdate(eventId, { $inc: { registeredCount: 1 } });

    res.status(201).json(registration);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteRegistration = async (req, res) => {
  try {
    const registration = await Registration.findById(req.params.id).populate('eventId');
    if (!registration) return res.status(404).json({ message: 'Registration not found' });

    // Check authorization (Admin or Event Creator)
    if (registration.eventId.createdBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to delete this registration' });
    }

    await Registration.findByIdAndDelete(req.params.id);
    
    // Decrement event count
    await Event.findByIdAndUpdate(registration.eventId._id, { $inc: { registeredCount: -1 } });

    res.json({ message: 'Registration deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getMyRegistrations = async (req, res) => {
  try {
    const registrations = await Registration.find({ userId: req.user._id }).populate('eventId');
    res.json(registrations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getEventRegistrations = async (req, res) => {
  try {
    const registrations = await Registration.find({ eventId: req.params.eventId }).populate('userId', 'name email phone rollNo department');
    res.json(registrations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAllRegistrations = async (req, res) => {
  try {
    const registrations = await Registration.find().populate('eventId', 'title').sort({ createdAt: -1 }).limit(10);
    res.json(registrations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.approveRegistration = async (req, res) => {
  try {
    const registration = await Registration.findById(req.params.id).populate('userId eventId');
    if (!registration) return res.status(404).json({ message: 'Registration not found' });

    // Check if the user is the creator of the event OR an admin
    if (registration.eventId.createdBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to approve this registration' });
    }

    // Generate QR Code
    const qrData = JSON.stringify({
      registrationId: registration._id,
      userName: registration.userId.name,
      eventName: registration.eventId.title
    });
    const qrCode = await QRCode.toDataURL(qrData);

    registration.status = 'approved';
    registration.qrCode = qrCode;
    await registration.save();

    // Update event count
    await Event.findByIdAndUpdate(registration.eventId._id, { $inc: { registeredCount: 1 } });

    res.json(registration);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.rejectRegistration = async (req, res) => {
  try {
    const registration = await Registration.findById(req.params.id).populate('eventId');
    if (!registration) return res.status(404).json({ message: 'Registration not found' });

    // Check if the user is the creator of the event OR an admin
    if (registration.eventId.createdBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to reject this registration' });
    }

    registration.status = 'rejected';
    await registration.save();
    res.json(registration);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
