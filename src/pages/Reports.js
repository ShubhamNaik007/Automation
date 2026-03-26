import React, { useState, useEffect } from 'react';
import { executionApi } from '../services/executionApi';
import './Reports.css';
import { useNavigate } from 'react-router-dom';

const DEFAULT_RUNS = [
  {
    runId: 'r1',
    testName: 'Product Search Test',
    project: 'E-commerce Platform',
    runBy: 'You',
    status: 'PASS',
    duration: '2m 34s',
    date: 'Feb 3, 2:30 PM',
  },
  {
    runId: 'r2',
    testName: 'User Login',
    project: 'E-commerce Platform',
    runBy: 'Sarah W',
    status: 'PASS',
    duration: '1m 12s',
    date: 'Feb 3, 1:59 PM',
  },
  {
    runId: 'r3',
    testName: 'Checkout Flow',
    project: 'E-commerce Platform',
    runBy: 'Mike J',
    status: 'FAIL',
    duration: '3m 45s',
    date: 'Feb 2, 12:20 PM',
  },
];

export default function Reports() {
  const [runs, setRuns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    // API integration can be added here
    setRuns(DEFAULT_RUNS);
    setLoading(false);
  }, []);

  const filtered = runs.filter(run =>
    (!search || run.testName.toLowerCase().includes(search.toLowerCase())) &&
    (!status || run.status === status)
  );

  function renderStatus(status) {
    if (status === 'PASS') return <span className="status-pass">PASS</span>;
    if (status === 'FAIL') return <span className="status-fail">FAIL</span>;
    if (status === 'RUNNING') return <span className="status-running">RUNNING</span>;
    return status;
  }

  return (
    <div className="reports-page">
      <div className="reports-header">
        <h2>Test Reports</h2>
      </div>
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search by test name..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <select value={status} onChange={e => setStatus(e.target.value)}>
          <option value="">All Statuses</option>
          <option value="PASS">PASS</option>
          <option value="FAIL">FAIL</option>
          <option value="RUNNING">RUNNING</option>
        </select>
      </div>
      <table className="reports-table">
        <thead>
          <tr>
            <th>Test Name</th>
            <th>Project</th>
            <th>Run By</th>
            <th>Status</th>
            <th>Duration</th>
            <th>Date & Time</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr><td colSpan="7">Loading...</td></tr>
          ) : filtered.length === 0 ? (
            <tr><td colSpan="7">No reports found.</td></tr>
          ) : (
            filtered.map(run => (
              <tr key={run.runId}>
                <td>{run.testName}</td>
                <td>{run.project}</td>
                <td>{run.runBy}</td>
                <td>{renderStatus(run.status)}</td>
                <td>{run.duration}</td>
                <td>{run.date}</td>
                <td>
                  <button className="details-btn" onClick={() => navigate(`/reports/${run.runId}`)}>Details</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
