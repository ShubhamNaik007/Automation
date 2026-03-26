import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './Reports.css';

// Mock data for demonstration
const MOCK_DETAIL = {
  testName: 'Product Search Test',
  project: 'E-commerce Platform',
  runBy: 'John Doe',
  status: 'PASS',
  duration: '2m 34s',
  stepsPassed: 5,
  stepsTotal: 5,
  successRate: '100%',
  screenshots: [
    { label: 'Step 1: Homepage' },
    { label: 'Step 2: Search Input' },
    { label: 'Step 3: Results Page' },
  ],
  log: '[14:28:01] < Step 1: Navigated to https://shop.company.com\n[14:28:02] / Step 2: Search field located [ID: search-input]\n[14:28:03] / Step 3: Search button clicked\n[14:28:05] / Step 4: Results page loaded\n[14:28:06] / Step 5: Found 15 products\n[14:28:06] \u2714 TEST PASSED - 5/5 OK',
};

export default function ReportDetail() {
  const { runId } = useParams();
  const navigate = useNavigate();
  const d = MOCK_DETAIL;

  return (
    <div className="reports-page" style={{ maxWidth: 900 }}>
      <div className="reports-header">
        <div>
          <div style={{ fontSize: '1.5em', fontWeight: 600 }}>Test Report Detail</div>
          <div style={{ color: '#6366f1', fontWeight: 500, marginTop: 2 }}>
            {d.testName} - Execution #{runId}
          </div>
        </div>
      </div>
      <div style={{ background: '#f8fafc', borderRadius: 8, padding: '1.2em', marginBottom: 24 }}>
        <div style={{ fontWeight: 600, fontSize: '1.2em', marginBottom: 8 }}>{d.testName}</div>
        <div style={{ color: '#888', marginBottom: 8 }}>{d.project} · Run by {d.runBy}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ color: '#10b981', fontWeight: 600, border: '1px solid #10b981', borderRadius: 8, padding: '0.2em 1em' }}>✓ PASSED</div>
        </div>
      </div>
      <div style={{ display: 'flex', gap: 24, marginBottom: 32 }}>
        <div style={{ flex: 1, textAlign: 'center', border: '1px solid #e5e7eb', borderRadius: 8, padding: 16 }}>
          <div style={{ fontSize: 18, fontWeight: 600 }}>{d.duration}</div>
          <div style={{ color: '#888' }}>DURATION</div>
        </div>
        <div style={{ flex: 1, textAlign: 'center', border: '1px solid #e5e7eb', borderRadius: 8, padding: 16 }}>
          <div style={{ fontSize: 18, fontWeight: 600 }}>{d.stepsPassed}/{d.stepsTotal}</div>
          <div style={{ color: '#888' }}>STEPS PASSED</div>
        </div>
        <div style={{ flex: 1, textAlign: 'center', border: '1px solid #e5e7eb', borderRadius: 8, padding: 16 }}>
          <div style={{ fontSize: 18, fontWeight: 600 }}>{d.successRate}</div>
          <div style={{ color: '#888' }}>SUCCESS RATE</div>
        </div>
      </div>
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontWeight: 600, marginBottom: 8 }}>📸 Screenshots</div>
        <div style={{ display: 'flex', gap: 24 }}>
          {d.screenshots.map((s, i) => (
            <div key={i} style={{ background: '#f3f4f6', borderRadius: 8, padding: 16, textAlign: 'center', flex: 1 }}>
              <div style={{ fontSize: 32, marginBottom: 8 }}>🖼️</div>
              <div style={{ color: '#444' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontWeight: 600, marginBottom: 8 }}>📝 Execution Log</div>
        <pre style={{ background: '#22223b', color: '#a7f3d0', borderRadius: 8, padding: 16, fontSize: 15, overflowX: 'auto' }}>{d.log}</pre>
      </div>
      <div style={{ display: 'flex', gap: 16, marginBottom: 24 }}>
        <button className="details-btn" style={{ flex: 1 }}>Run Again</button>
        <button className="details-btn" style={{ flex: 1 }}>Download</button>
        <button className="details-btn" style={{ flex: 1, background: '#e5e7eb', color: '#444' }} onClick={() => navigate(-1)}>Back</button>
      </div>
    </div>
  );
}
