// src/components/steps/StepGoals.jsx
import React from 'react';
import { GOALS_LIST } from '../../utils/constants';

const StepGoals = ({ selected, onChange, notSure, onNotSureChange }) => {
  const handleToggle = (goal) => {
    if (notSure) return;
    let newSelected = [...selected];
    if (newSelected.includes(goal)) {
      newSelected = newSelected.filter(g => g !== goal);
    } else {
      if (newSelected.length >= 2) {
        alert('You can select up to 2 career goals.');
        return;
      }
      newSelected.push(goal);
    }
    onChange(newSelected);
  };

  return (
    <div>
      <h3 style={{ color: '#0d1f3c' }}>Step 4: Select Your Career Goals</h3>
      <p style={{ color: '#4a5568' }}>Choose up to 2 goals you want to achieve.</p>

      <div style={{ margin: '20px 0', padding: '15px', backgroundColor: '#e3edfb', borderRadius: '8px' }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', color: '#0d1f3c', fontWeight: '500' }}>
          <input
            type="checkbox"
            checked={notSure}
            onChange={() => {
              if (selected.length > 0 && !notSure) {
                if (!window.confirm('Selecting "Not Sure Yet" will clear your goals.')) return;
                onChange([]);
              }
              onNotSureChange(!notSure);
            }}
            style={{ width: '18px', height: '18px' }}
          />
          <span>Not Sure Yet</span>
        </label>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
        gap: '10px'
      }}>
        {GOALS_LIST.map(goal => (
          <label
            key={goal}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '12px 16px',
              backgroundColor: selected.includes(goal) ? '#0d1f3c' : '#f0f2f5',
              borderRadius: '8px',
              cursor: notSure ? 'not-allowed' : 'pointer',
              opacity: notSure ? 0.6 : 1,
              border: selected.includes(goal) ? '2px solid #0d1f3c' : '2px solid #cbd5e0',
              transition: 'all 0.2s',
              color: selected.includes(goal) ? '#ffffff' : '#0d1f3c',
              fontWeight: selected.includes(goal) ? '600' : '400'
            }}
          >
            <input
              type="checkbox"
              checked={selected.includes(goal)}
              onChange={() => handleToggle(goal)}
              disabled={notSure}
              style={{ width: '18px', height: '18px' }}
            />
            {goal}
          </label>
        ))}
      </div>
    </div>
  );
};

export default StepGoals;