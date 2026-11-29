const Event = require('../models/Event');

exports.createEvent = async (req, res) => {
  try {
    const { title, description, date, venue, category, maxSeats } = req.body;
    const image = req.file ? `/uploads/${req.file.filename}` : '';

    const event = await Event.create({
      title,
      description ,
      date,
      venue,
      category,
      image,
      maxSeats,
      createdBy: req.user._id,
      status: 'pending' // Default status
    });

    res.status(201).json(event);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getApprovedEvents = async (req, res) => {
  try {
    const events = await Event.find({ status: 'approved' }).populate('createdBy', 'name');
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getPendingEvents = async (req, res) => {
  try {
    const events = await Event.find({ status: 'pending' }).populate('createdBy', 'name');
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.approveEvent = async (req, res) => {
  try {
    const event = await Event.findByIdAndUpdate(req.params.id, { status: 'approved' }, { new: true });
    res.json(event);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.rejectEvent = async (req, res) => {
  try {
    const event = await Event.findByIdAndUpdate(req.params.id, { status: 'rejected' }, { new: true });
    res.json(event);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getOrganizerEvents = async (req, res) => {
  try {
    let events;
    if (req.user.role === 'admin') {
      events = await Event.find();
    } else {
      events = await Event.find({ createdBy: req.user._id });
    }
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
