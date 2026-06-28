// src/pages/RecommendationPage.jsx
import React from 'react';
import { useRecommendationWizard } from '../hooks/useRecommendationWizard';
import StepBackground from '../components/steps/StepBackground';
import StepMarks from '../components/steps/StepMarks';
import StepInterests from '../components/steps/StepInterests';
import StepGoals from '../components/steps/StepGoals';
import StepResults from '../components/steps/StepResults';

const RecommendationPage = ({ setView }) => {
  const wizard = useRecommendationWizard();

  const renderStep = () => {
    switch (wizard.currentStep) {
      case 1:
        return (
          <StepBackground
            value={wizard.background}
            onChange={(val) => wizard.updateField('background', val)}
          />
        );
      case 2:
        return (
          <StepMarks
            background={wizard.background}
            marks={wizard.marks}
            updateField={wizard.updateField}
          />
        );
      case 3:
        return (
          <StepInterests
            selected={wizard.interests}
            onChange={(val) => wizard.updateField('interests', val)}
            unsure={wizard.isInterestsUnsure}
            onUnsureChange={(val) => wizard.updateField('isInterestsUnsure', val)}
          />
        );
      case 4:
        return (
          <StepGoals
            selected={wizard.goals}
            onChange={(val) => wizard.updateField('goals', val)}
            notSure={wizard.isGoalsUnsure}
            onNotSureChange={(val) => wizard.updateField('isGoalsUnsure', val)}
          />
        );
      case 5:
        return <StepResults recommendations={wizard.recommendations} />;
      default:
        return null;
    }
  };

  return (
    <div style={{ maxWidth: '900px', margin: '40px auto', padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <div style={{
        backgroundColor: '#1a3a7a',
        color: 'white',
        padding: '20px',
        borderRadius: '10px 10px 0 0',
        textAlign: 'center',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <button
          onClick={() => setView('dashboard')}
          style={{
            background: 'transparent',
            border: 'none',
            color: 'white',
            fontSize: '1.5rem',
            cursor: 'pointer',
            padding: '5px 10px'
          }}
        >
          ←
        </button>
        <div>
          <h1 style={{ margin: 0, fontSize: '1.5rem' }}>🎓 AI Degree Recommendation</h1>
          <p style={{ margin: '5px 0 0', opacity: 0.9 }}>Step {wizard.currentStep} of 5</p>
        </div>
        <div style={{ width: '50px' }}></div>
      </div>

      <div style={{
        backgroundColor: 'white',
        padding: '30px',
        borderRadius: '0 0 10px 10px',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
        minHeight: '400px'
      }}>
        {wizard.error && (
          <div style={{
            backgroundColor: '#ffebee',
            color: '#c62828',
            padding: '12px',
            borderRadius: '6px',
            marginBottom: '20px'
          }}>
            ❌ {wizard.error}
          </div>
        )}
        {wizard.loading ? (
          <div style={{ textAlign: 'center', padding: '40px' }}>
            ⏳ Generating your recommendations...
          </div>
        ) : (
          renderStep()
        )}
      </div>

      {wizard.currentStep < 5 && (
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '20px' }}>
          {wizard.currentStep > 1 && (
            <button
              onClick={wizard.goToPreviousStep}
              style={{
                padding: '12px 30px',
                backgroundColor: '#6c757d',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer'
              }}
            >
              ← Back
            </button>
          )}
          <button
            onClick={wizard.goToNextStep}
            style={{
              padding: '12px 30px',
              backgroundColor: '#1a3a7a',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              marginLeft: 'auto'
            }}
          >
            {wizard.currentStep === 4 ? '🎯 Get Recommendations' : 'Next →'}
          </button>
        </div>
      )}

      {wizard.currentStep === 5 && (
        <div style={{ marginTop: '20px', textAlign: 'center' }}>
          <button
            onClick={wizard.clearAllData}
            style={{
              padding: '12px 30px',
              backgroundColor: '#2e7d32',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer'
            }}
          >
            🔄 Start Over
          </button>
        </div>
      )}
    </div>
  );
};

export default RecommendationPage;