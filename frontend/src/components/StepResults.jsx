// src/components/steps/StepResults.jsx
import React from 'react';

const StepResults = ({ recommendations }) => {
  if (!recommendations || recommendations.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '40px' }}>
        <h3>No recommendations found</h3>
        <p style={{ color: '#666' }}>Please check your marks or try selecting different interests/goals.</p>
      </div>
    );
  }

  return (
    <div>
              <h2 style={{ 
          color: '#0d1f3c', 
          borderBottom: '2px solid #0d1f3c', 
          paddingBottom: '8px', 
          fontSize: '1.6rem',
          fontWeight: '600'
        }}>
           Recommended Programs
        </h2>

      {recommendations.map((rec, index) => (
        <div
          key={index}
          style={{
            marginTop: '20px',
            padding: '20px',
            backgroundColor: index === 0 ? '#e3edfb' : '#f0f2f5',
            borderRadius: '10px',
            borderLeft: index === 0 ? '6px solid #0d1f3c' : '6px solid #4a5568',
            boxShadow: '0 2px 8px rgba(0,0,0,0.15)'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <h3 style={{ 
                margin: 0, 
                color: '#0d1f3c', 
                fontSize: '1.4rem',    // 👈 ADD THIS - makes it smaller
                fontWeight: '600'
              }}>
                {rec.program_name}
              </h3>
            <span style={{ 
              fontSize: '20px', 
              fontWeight: 'bold', 
              color: '#0d1f3c',
              backgroundColor: '#e3edfb',
              padding: '4px 16px',
              borderRadius: '8px'
            }}>
              {rec.match_score.toFixed(1)}%
            </span>
          </div>

          <p style={{ fontWeight: 'bold', color: '#0d1f3c', marginTop: '10px', fontSize: '1.05rem' }}>
            {rec.summary}
          </p>

          <div style={{ marginTop: '10px' }}>
            <strong style={{ color: '#0d1f3c', fontSize: '1.05rem' }}>🔍 Detailed Analysis</strong>
            {rec.detailed_reasons && rec.detailed_reasons.map((paragraph, i) => (
              <div
                key={i}
                style={{
                  backgroundColor: '#ffffff',
                  padding: '12px 16px',
                  borderRadius: '6px',
                  marginTop: '8px',
                  lineHeight: '1.7',
                  border: '1px solid #d0d7de',
                  whiteSpace: 'pre-wrap',
                  color: '#1a202c',
                  fontSize: '0.95rem'
                }}
              >
                {paragraph}
              </div>
            ))}
          </div>

          {rec.top_strengths && rec.top_strengths.length > 0 && (
            <div style={{ marginTop: '14px' }}>
              <span style={{ 
                backgroundColor: '#0d1f3c', 
                color: '#ffffff', 
                padding: '6px 16px', 
                borderRadius: '20px', 
                fontSize: '0.9rem', 
                fontWeight: 'bold' 
              }}>
                📊 Key Strengths: {rec.top_strengths.join(' & ')}
              </span>
            </div>
          )}

          {index === 0 && (
            <div style={{ 
              marginTop: '14px', 
              padding: '12px 16px', 
              backgroundColor: '#0d1f3c', 
              borderRadius: '6px', 
              fontWeight: 'bold', 
              color: '#ffffff'
            }}>
              🏆 Top Recommendation – This program is your strongest match!
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default StepResults;