const express = require('express');
const router = express.Router();
const Attendance = require('../models/Attendance');

// GET: Fetch all attendance records
router.get('/', async (req, res) => {
  try {
    const records = await Attendance.find().sort({ date: -1 });
    res.json(records);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST: Add new attendance record (for testing and populating data)
router.post('/', async (req, res) => {
  const record = new Attendance({
    studentName: req.body.studentName,
    rollNo: req.body.rollNo,
    status: req.body.status
  });

  try {
    const newRecord = await record.save();
    res.status(201).json(newRecord);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT: Update attendance status
router.put('/:id', async (req, res) => {
  try {
    const record = await Attendance.findById(req.params.id);
    if (!record) return res.status(404).json({ message: 'Record not found' });

    if (req.body.status) record.status = req.body.status;
    
    const updatedRecord = await record.save();
    res.json(updatedRecord);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE: Delete an incorrect attendance record
router.delete('/:id', async (req, res) => {
  try {
    const record = await Attendance.findByIdAndDelete(req.params.id);
    if (!record) return res.status(404).json({ message: 'Record not found' });
    
    res.json({ message: 'Record deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
