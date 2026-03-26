import React from 'react';
import './AIGeneratedTest.css';

export default function AIGeneratedTest({ generated, onSave, onRun }) {
  if (!generated) return null;
  return (
    <div className="generated-test-section">
      <div style={{ fontWeight: 500, marginBottom: 8 }}>✨ AI Generated Test</div>
      <pre className="generated-test-code">{generated.generatedCode}</pre>
      <div className="form-actions">
        <button className="save-btn" type="button" onClick={onSave}>Save Test</button>
        <button className="generate-btn" type="button" onClick={onRun}>Run Now</button>
      </div>
    </div>
  );
}
