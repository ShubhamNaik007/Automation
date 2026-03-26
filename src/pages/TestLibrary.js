import React, { useEffect, useState } from 'react';
import { aiTestsApi } from '../services/aiTestsApi';
import { projectsApi } from '../services/projectsApi';
import { useNavigate } from 'react-router-dom';
import './TestLibrary.css';

const DEFAULT_TESTS = [
  {
    id: 't1',
    testName: 'Product Search Test',
    project: 'E-commerce Platform',
    status: 'PASS',
    lastRun: '2 hours ago',
  },
  {
    id: 't2',
    testName: 'User Login Flow',
    project: 'E-commerce Platform',
    status: 'RUNNING',
    lastRun: 'Running now...',
  },
  {
    id: 't3',
    testName: 'Checkout Process',
    project: 'E-commerce Platform',
    status: 'FAIL',
    lastRun: '1 day ago',
  },
  {
    id: 't4',
    testName: 'Add Contact',
    project: 'CRM System',
    status: 'PASS',
    lastRun: '3 hours ago',
  },
];

export default function TestLibrary() {
  const [tests, setTests] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    aiTestsApi.getAll()
      .then((data) => {
        // Map API data to table format
        setTests(data.map((t) => ({
          id: t.testCaseId,
          testName: t.testName,
          project: t.projectId, // Will resolve to name if needed
          status: t.status,
          lastRun: t.executionRun?.finishedAt ? new Date(t.executionRun.finishedAt).toLocaleString() : 'Never',
        })));
        setLoading(false);
      })
      .catch(() => {
        setTests(DEFAULT_TESTS);
        setLoading(false);
      });
  }, []);

  function renderStatus(status) {
    if (status === 'PASS') return <span className="status-pass">PASS</span>;
    if (status === 'FAIL') return <span className="status-fail">FAIL</span>;
    if (status === 'RUNNING') return <span className="status-running">RUNNING</span>;
    return status;
  }

  return (
    <div className="test-library-page">
      <div className="test-library-header">
        <h2>Test Library</h2>
        <button className="create-test-btn">+ Create Test</button>
      </div>
      <table className="test-table">
        <thead>
          <tr>
            <th>Test Name</th>
            <th>Project</th>
            <th>Status</th>
            <th>Last Run</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr><td colSpan="5">Loading...</td></tr>
          ) : (
            tests.map((test) => (
              <tr key={test.id}>
                <td>{test.testName}</td>
                <td>{test.project}</td>
                <td>{renderStatus(test.status)}</td>
                <td>{test.lastRun}</td>
                <td>
                  {test.status === 'RUNNING' ? (
                    <>
                      <button className="stop-btn action-btn">Stop</button>
                      <button className="edit-btn action-btn" onClick={() => navigate(`/edit-test/${test.id}`)}>Edit</button>
                    </>
                  ) : (
                    <>
                      <button className="action-btn">Run</button>
                      <button className="edit-btn action-btn" onClick={() => navigate(`/edit-test/${test.id}`)}>Edit</button>
                    </>
                  )}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
      <div className="info-box">
        <b>Action Button Logic</b><br />
        PASS or FAIL: Shows Run + Edit buttons<br />
        RUNNING: Shows Stop + Edit buttons (Stop button is red/danger)<br />
        Edit: Always visible - redirects to Edit Test page with pre-filled data
      </div>
    </div>
  );
}
