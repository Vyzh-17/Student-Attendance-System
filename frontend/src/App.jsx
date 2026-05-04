import React, { useState, useEffect } from 'react';
import axios from 'axios';
import AttendanceList from './components/AttendanceList';
import AddAttendanceForm from './components/AddAttendanceForm';
import './App.css';

function App() {
  const [attendances, setAttendances] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_URL = 'http://localhost:5000/api/attendance';

  const fetchAttendance = async () => {
    try {
      setLoading(true);
      const res = await axios.get(API_URL);
      setAttendances(res.data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch attendance records.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAttendance();
  }, []);

  const handleUpdateStatus = async (id, newStatus) => {
    try {
      await axios.put(`${API_URL}/${id}`, { status: newStatus });
      // Update local state instantly
      setAttendances(prev => 
        prev.map(record => record._id === id ? { ...record, status: newStatus } : record)
      );
    } catch (err) {
      console.error('Failed to update status', err);
      alert('Failed to update status');
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      // Remove from local state instantly
      setAttendances(prev => prev.filter(record => record._id !== id));
    } catch (err) {
      console.error('Failed to delete record', err);
      alert('Failed to delete record');
    }
  };

  const handleAdd = async (newRecord) => {
    try {
      const res = await axios.post(API_URL, newRecord);
      setAttendances([res.data, ...attendances]);
    } catch (err) {
      console.error('Failed to add record', err);
      alert('Failed to add record');
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Student Attendance Portal</h1>
        <p>Manage and track student attendance records efficiently.</p>
      </header>

      <main className="main-content">
        <section className="left-panel">
          <AddAttendanceForm onAdd={handleAdd} />
        </section>
        
        <section className="right-panel">
          {loading ? (
            <div className="card loading">Loading records...</div>
          ) : error ? (
            <div className="card error">{error}</div>
          ) : (
            <AttendanceList 
              attendances={attendances} 
              onUpdateStatus={handleUpdateStatus} 
              onDelete={handleDelete} 
            />
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
