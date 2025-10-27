
import React from 'react';
import { useLanguage } from '../context/LanguageContext';

interface StepIndicatorProps {
  currentStep: number;
  totalSteps: number;
  stepTitles: string[];
}

const StepIndicator: React.FC<StepIndicatorProps> = ({ currentStep, totalSteps, stepTitles }) => {
  const { translations } = useLanguage();

  return (
    <div className="w-full py-4 px-2">
      <div className="flex items-center justify-between">
        {Array.from({ length: totalSteps }, (_, i) => i + 1).map((step) => (
          <React.Fragment key={step}>
            <div className="flex flex-col items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                  currentStep >= step ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-500'
                }`}
              >
                {step}
              </div>
              <p className={`mt-2 text-xs text-center font-medium ${
                currentStep >= step ? 'text-blue-600' : 'text-slate-500'
              }`}>{stepTitles[step-1]}</p>
            </div>
            {step < totalSteps && (
              <div className={`flex-1 h-1 mx-2 transition-colors ${
                currentStep > step ? 'bg-blue-600' : 'bg-slate-200'
              }`}></div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default StepIndicator;
