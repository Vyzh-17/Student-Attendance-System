import React from 'react';

const AttendanceList = ({ attendances, onUpdateStatus, onDelete }) => {
  if (attendances.length === 0) {
    return <div className="card empty-state">No attendance records found.</div>;
  }

  return (
    <div className="card">
      <h2>Attendance Records</h2>
      <div className="table-responsive">
        <table className="attendance-table">
          <thead>
            <tr>
              <th>Student</th>
              <th>Roll No</th>
              <th>Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {attendances.map(record => (
              <tr key={record._id}>
                <td className="fw-bold">{record.studentName}</td>
                <td>{record.rollNo}</td>
                <td>{new Date(record.date).toLocaleDateString()}</td>
                <td>
                  <span className={`status-badge ${record.status.toLowerCase()}`}>
                    {record.status}
                  </span>
                </td>
                <td className="actions-cell">
                  <select 
                    value={record.status} 
                    onChange={(e) => onUpdateStatus(record._id, e.target.value)}
                    className="status-select"
                  >
                    <option value="Present">Mark Present</option>
                    <option value="Absent">Mark Absent</option>
                    <option value="Late">Mark Late</option>
                  </select>
                  <button 
                    onClick={() => onDelete(record._id)} 
                    className="btn-danger"
                    title="Delete Record"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AttendanceList;
