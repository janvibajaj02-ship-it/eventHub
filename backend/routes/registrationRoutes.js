const express = require('express');
const { 
  registerForEvent, 
  getMyRegistrations, 
  getEventRegistrations, 
  approveRegistration, 
  rejectRegistration,
  deleteRegistration,
  getAllRegistrations 
} = require('../controllers/registrationController');
const { auth, authorize } = require('../middleware/auth');
const router = express.Router();

router.post('/', auth, authorize('student'), registerForEvent);
router.get('/my', auth, getMyRegistrations);
router.get('/all', auth, authorize('admin'), getAllRegistrations);
router.get('/event/:eventId', auth, authorize('organizer', 'admin'), getEventRegistrations);
router.put('/approve/:id', auth, authorize('organizer', 'admin'), approveRegistration);
router.put('/reject/:id', auth, authorize('organizer', 'admin'), rejectRegistration);
router.delete('/:id', auth, authorize('organizer', 'admin'), deleteRegistration);

module.exports = router;
