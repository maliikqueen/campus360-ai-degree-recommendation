// src/components/steps/StepInterests.jsx
import React from 'react';
import { INTERESTS_LIST } from '../../utils/constants';

const StepInterests = ({ selected, onChange, unsure, onUnsureChange }) => {
  const handleToggle = (interest) => {
    if (unsure) return;
    let newSelected = [...selected];
    if (newSelected.includes(interest)) {
      newSelected = newSelected.filter(i => i !== interest);
    } else {
      if (newSelected.length >= 3) {
        alert('You can select up to 3 interests.');
        return;
      }
      newSelected.push(interest);
    }
    onChange(newSelected);
  };

  return (
    <div>
      <h3 style={{ color: '#0d1f3c' }}>Step 3: Select Your Interests</h3>
      <p style={{ color: '#4a5568' }}>Choose up to 3 areas you're passionate about.</p>

      <div style={{ margin: '20px 0', padding: '15px', backgroundColor: '#e3edfb', borderRadius: '8px' }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', color: '#0d1f3c', fontWeight: '500' }}>
          <input
            type="checkbox"
            checked={unsure}
            onChange={() => {
              if (selected.length > 0 && !unsure) {
                if (!window.confirm('Selecting "Not sure" will clear your interests.')) return;
                onChange([]);
              }
              onUnsureChange(!unsure);
            }}
            style={{ width: '18px', height: '18px' }}
          />
          <span>I'm not sure about my interests. Recommend based on my academic strengths.</span>
        </label>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
        gap: '10px'
      }}>
        {INTERESTS_LIST.map(interest => (
          <label
            key={interest}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '12px 15px',
              backgroundColor: selected.includes(interest) ? '#0d1f3c' : '#f0f2f5',
              borderRadius: '8px',
              cursor: unsure ? 'not-allowed' : 'pointer',
              opacity: unsure ? 0.6 : 1,
              border: selected.includes(interest) ? '2px solid #0d1f3c' : '2px solid #cbd5e0',
              transition: 'all 0.2s',
              color: selected.includes(interest) ? '#ffffff' : '#0d1f3c',
              fontWeight: selected.includes(interest) ? '600' : '400'
            }}
          >
            <input
              type="checkbox"
              checked={selected.includes(interest)}
              onChange={() => handleToggle(interest)}
              disabled={unsure}
              style={{ width: '18px', height: '18px' }}
            />
            {interest}
          </label>
        ))}
      </div>
    </div>
  );
};

export default StepInterests;