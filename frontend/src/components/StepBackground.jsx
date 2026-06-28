// src/components/steps/StepBackground.jsx
import React from 'react';
import { BACKGROUND_CHOICES } from '../../utils/constants';

const StepBackground = ({ value, onChange }) => (
  <div>
    <h3 style={{ color: '#0d1f3c' }}>Step 1: Select Your Intermediate Background</h3>
    <p style={{ color: '#4a5568', marginBottom: '20px' }}>Choose the group you studied in 11th and 12th grade.</p>
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      style={{
        width: '100%',
        padding: '14px',
        fontSize: '1rem',
        borderRadius: '8px',
        border: '2px solid #cbd5e0',
        backgroundColor: 'white',
        color: '#0d1f3c',
        fontWeight: '500'
      }}
    >
      <option value="">-- Select Background --</option>
      {BACKGROUND_CHOICES.map(bg => (
        <option key={bg} value={bg}>{bg}</option>
      ))}
    </select>
  </div>
);

export default StepBackground;