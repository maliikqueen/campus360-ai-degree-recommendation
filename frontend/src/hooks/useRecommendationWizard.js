// src/hooks/useRecommendationWizard.js
import { useState, useCallback, useEffect } from 'react';
import { submitProfile, fetchRecommendations } from '../services/recommendationApi';
import { SUBJECT_MAP } from '../utils/constants';

const STORAGE_KEY = 'recommendation_wizard_data';
const HAS_RECOMMENDATIONS_KEY = 'recommendation_has_results';

export const useRecommendationWizard = () => {
  // Check if recommendations were already shown
  const hasRecommendations = () => {
    try {
      return localStorage.getItem(HAS_RECOMMENDATIONS_KEY) === 'true';
    } catch {
      return false;
    }
  };

  // Load saved data OR start fresh
  const loadSavedData = () => {
    if (hasRecommendations()) {
      localStorage.removeItem(STORAGE_KEY);
      return {
        background: '',
        marks: {},
        interests: [],
        goals: [],
        isInterestsUnsure: false,
        isGoalsUnsure: false,
      };
    }

    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          background: parsed.background || '',
          marks: parsed.marks || {},
          interests: parsed.interests || [],
          goals: parsed.goals || [],
          isInterestsUnsure: parsed.isInterestsUnsure || false,
          isGoalsUnsure: parsed.isGoalsUnsure || false,
        };
      }
    } catch (e) {}
    return {
      background: '',
      marks: {},
      interests: [],
      goals: [],
      isInterestsUnsure: false,
      isGoalsUnsure: false,
    };
  };

  const [currentStep, setCurrentStep] = useState(() => {
    if (hasRecommendations()) return 1;
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return parsed.currentStep || 1;
      }
    } catch {}
    return 1;
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [recommendations, setRecommendations] = useState(null);
  const [formData, setFormData] = useState(loadSavedData);

  // Auto-save to localStorage
  useEffect(() => {
    if (hasRecommendations()) return;
    const dataToSave = { ...formData, currentStep };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(dataToSave));
    } catch (e) {}
  }, [formData, currentStep]);

  const { background, marks, interests, goals, isInterestsUnsure, isGoalsUnsure } = formData;

  const validateStep = useCallback((step) => {
    if (step === 1 && !background) {
      setError('Please select your educational background.');
      return false;
    }
    if (step === 2) {
      const subjects = SUBJECT_MAP[background] || [];
      const allFilled = subjects.every(s => marks[s] !== undefined && marks[s] !== '');
      if (!allFilled) {
        setError('Please enter marks for all subjects.');
        return false;
      }
    }
    setError('');
    return true;
  }, [background, marks]);

  const goToNextStep = useCallback(() => {
    if (!validateStep(currentStep)) return;
    if (currentStep === 4) {
      handleSubmit();
    } else {
      setCurrentStep(prev => prev + 1);
    }
  }, [currentStep, validateStep]);

  const goToPreviousStep = useCallback(() => {
    setCurrentStep(prev => prev - 1);
  }, []);

 const handleSubmit = useCallback(async () => {
  setLoading(true);
  setError('');
  try {
    const payload = {
  educational_background: background,
  marks: Object.entries(marks).map(([subject_name, marks_obtained]) => ({
    subject_name,
    marks_obtained: parseFloat(marks_obtained),
    total_marks: 200,
  })),
  interest_names: isInterestsUnsure ? [] : interests,   // 👈 Changed
  goal_names: isGoalsUnsure ? [] : goals,               // 👈 Changed
};

    console.log('📦 Payload:', payload);
    await submitProfile(payload);
    
    const results = await fetchRecommendations();
    setRecommendations(results);
    setCurrentStep(5);
    localStorage.setItem(HAS_RECOMMENDATIONS_KEY, 'true');
  } catch (err) {
    console.error('❌ Error:', err);
    setError(err.response?.data?.detail || 'Something went wrong. Please try again.');
  } finally {
    setLoading(false);
  }
}, [background, marks, interests, goals, isInterestsUnsure, isGoalsUnsure]);

  const updateField = useCallback((field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (error) setError('');
  }, [error]);

  const clearAllData = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(HAS_RECOMMENDATIONS_KEY);
    setFormData({
      background: '',
      marks: {},
      interests: [],
      goals: [],
      isInterestsUnsure: false,
      isGoalsUnsure: false,
    });
    setCurrentStep(1);
    setRecommendations(null);
  }, []);

  return {
    currentStep,
    loading,
    error,
    formData,
    recommendations,
    background,
    marks,
    interests,
    goals,
    isInterestsUnsure,
    isGoalsUnsure,
    updateField,
    goToNextStep,
    goToPreviousStep,
    clearAllData,
    setRecommendations,
  };
};
