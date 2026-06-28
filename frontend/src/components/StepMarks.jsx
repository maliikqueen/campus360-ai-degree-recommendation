// src/components/steps/StepMarks.jsx
import React from 'react';
import { SUBJECT_MAP } from '../../utils/constants';

const StepMarks = ({ background, marks, updateField }) => {
  const subjects = SUBJECT_MAP[background] || [];

  if (!background) {
    return <p style={{ color: '#4a5568' }}>⬅️ Please select your background first.</p>;
  }

  return (
    <div>
      <h3 style={{ color: '#0d1f3c' }}>Step 2: Enter Your Marks</h3>
      <div style={{
        backgroundColor: '#e3edfb',
        padding: '12px',
        borderRadius: '8px',
        marginBottom: '20px',
        borderLeft: '4px solid #0d1f3c',
        color: '#0d1f3c'
      }}>
        📝 Enter your <strong>total marks</strong> for each subject (out of 200).
        <br /><small>(Include Part-I, Part-II, and Practical combined.)</small>
      </div>

      {subjects.map(subject => (
        <div key={subject} style={{ marginBottom: '15px' }}>
          <label style={{ fontWeight: '600', display: 'block', marginBottom: '5px', color: '#0d1f3c' }}>{subject}</label>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <input
              type="number"
              min="0"
              max="200"
              placeholder="e.g., 175"
              value={marks[subject] || ''}
              onChange={(e) => updateField('marks', { ...marks, [subject]: parseFloat(e.target.value) || 0 })}
              style={{
                width: '100%',
                padding: '12px',
                border: '2px solid #cbd5e0',
                borderRadius: '6px',
                fontSize: '1rem',
                color: '#0d1f3c',
                fontWeight: '500'
              }}
            />
            <span style={{ fontWeight: 'bold', color: '#0d1f3c' }}>/ 200</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StepMarks;