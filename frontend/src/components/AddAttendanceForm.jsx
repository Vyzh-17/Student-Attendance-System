import React, { useState } from 'react';

const AddAttendanceForm = ({ onAdd }) => {
  const [formData, setFormData] = useState({
    studentName: '',
    rollNo: '',
    status: 'Present'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.studentName || !formData.rollNo) return;
    onAdd(formData);
    setFormData({ studentName: '', rollNo: '', status: 'Present' });
  };

  return (
    <div className="card">
      <h2>Add New Record</h2>
      <form onSubmit={handleSubmit} className="form-layout">
        <div className="form-group">
          <label>Student Name</label>
          <input 
            type="text" 
            value={formData.studentName} 
            onChange={(e) => setFormData({...formData, studentName: e.target.value})} 
            required 
            placeholder="E.g. John Doe"
          />
        </div>
        <div className="form-group">
          <label>Roll Number</label>
          <input 
            type="text" 
            value={formData.rollNo} 
            onChange={(e) => setFormData({...formData, rollNo: e.target.value})} 
            required 
            placeholder="E.g. CS101"
          />
        </div>
        <div className="form-group">
          <label>Initial Status</label>
          <select 
            value={formData.status} 
            onChange={(e) => setFormData({...formData, status: e.target.value})}
          >
            <option value="Present">Present</option>
            <option value="Absent">Absent</option>
            <option value="Late">Late</option>
          </select>
        </div>
        <button type="submit" className="btn-primary">Add Attendance</button>
      </form>
    </div>
  );
};

export default AddAttendanceForm;
