
import React, { useState } from 'react';
import Header from '../components/Header';
import FileUpload from '../components/FileUpload';
import StepIndicator from '../components/StepIndicator';
import { useLanguage } from '../context/LanguageContext';
import { Order, Driver, DocumentData } from '../types';

interface SubmissionFormPageProps {
  order: Order;
  onSubmit: (mainDriver: Driver, additionalDriver: Driver | null) => void;
  onBack: () => void;
}

const BLANK_DRIVER: Driver = {
    firstName: '',
    lastName: '',
    documents: {},
};

const SubmissionFormPage: React.FC<SubmissionFormPageProps> = ({ order, onSubmit, onBack }) => {
  const { translations } = useLanguage();
  const [mainDriver, setMainDriver] = useState<Driver>(order.mainDriver);
  const [hasAdditionalDriver, setHasAdditionalDriver] = useState(!!order.additionalDriver);
  const [additionalDriver, setAdditionalDriver] = useState<Driver | null>(order.additionalDriver || BLANK_DRIVER);
  
  const [isLoading, setIsLoading] = useState(false);

  const handleMainDriverChange = (field: keyof Driver, value: any) => {
    setMainDriver(prev => ({ ...prev, [field]: value }));
  };

  const handleMainDriverDocChange = (docType: string, data: DocumentData | null) => {
    setMainDriver(prev => ({
      ...prev,
      documents: { ...prev.documents, [docType]: data },
    }));
  };
  
  const handleAdditionalDriverChange = (field: keyof Driver, value: any) => {
    setAdditionalDriver(prev => prev ? ({ ...prev, [field]: value }) : null);
  };
  
  const handleAdditionalDriverDocChange = (docType: string, data: DocumentData | null) => {
    setAdditionalDriver(prev => prev ? ({
      ...prev,
      documents: { ...prev.documents, [docType]: data },
    }) : null);
  };

  const toggleAdditionalDriver = (hasDriver: boolean) => {
    setHasAdditionalDriver(hasDriver);
    if (hasDriver) {
        setAdditionalDriver(BLANK_DRIVER);
    } else {
        setAdditionalDriver(null);
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Basic validation could be added here
    onSubmit(mainDriver, hasAdditionalDriver ? additionalDriver : null);
  };
  
  const renderDriverForm = (driver: Driver, onDriverChange: Function, onDocChange: Function, isMain: boolean) => (
      <div className="space-y-4">
          <div>
            <label htmlFor={isMain ? "mainFirstName" : "addFirstName"} className="block text-sm font-medium text-slate-700">
              {translations.firstName}
            </label>
            <input
              type="text"
              id={isMain ? "mainFirstName" : "addFirstName"}
              value={driver.firstName}
              onChange={(e) => onDriverChange('firstName', e.target.value)}
              className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md text-sm shadow-sm"
              required
            />
          </div>
          <div>
            <label htmlFor={isMain ? "mainLastName" : "addLastName"} className="block text-sm font-medium text-slate-700">
              {translations.lastName}
            </label>
            <input
              type="text"
              id={isMain ? "mainLastName" : "addLastName"}
              value={driver.lastName}
              onChange={(e) => onDriverChange('lastName', e.target.value)}
              className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md text-sm shadow-sm"
              required
              readOnly={isMain}
            />
          </div>
          <h4 className="text-md font-semibold text-slate-800 pt-2">{translations.documents}</h4>
          <FileUpload id={isMain ? "mainLicense" : "addLicense"} label={translations.homeCountryLicense} onFileChange={(data) => onDocChange('license', data)} initialPreview={driver.documents.license?.preview} />
          <FileUpload id={isMain ? "mainIdp" : "addIdp"} label={translations.internationalPermit} onFileChange={(data) => onDocChange('idp', data)} initialPreview={driver.documents.idp?.preview} />
          <FileUpload id={isMain ? "mainPassport" : "addPassport"} label={translations.passport} onFileChange={(data) => onDocChange('passport', data)} initialPreview={driver.documents.passport?.preview} />
      </div>
  );

  return (
    <div className="flex flex-col h-full">
      <Header showLanguageSwitcher={true} />
      <div className="p-6 flex-grow">
        <div className="text-left mb-4">
            <button onClick={onBack} className="text-sm text-blue-600 hover:underline">&larr; {translations.backToStatus}</button>
        </div>

        <div className="bg-yellow-50 border-l-4 border-yellow-400 text-yellow-800 p-4 mb-6" role="alert">
          <p className="font-bold">{translations.docInfoNotice}</p>
          <a href="./documents-info.html" target="_blank" rel="noopener noreferrer" className="text-sm font-bold underline hover:text-yellow-900">{translations.docInfoLink}</a>
        </div>

        <StepIndicator currentStep={1} totalSteps={2} stepTitles={[translations.docUpload, translations.confirm]} />
        <div className="text-center my-6">
          <h2 className="text-2xl font-bold text-slate-800">{translations.submissionFormTitle}</h2>
          <p className="text-slate-500 mt-1">{translations.submissionFormSubtitle}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="bg-white border border-slate-200 rounded-lg p-4">
                <h3 className="text-lg font-bold text-slate-800 mb-4">{translations.mainDriver}</h3>
                {renderDriverForm(mainDriver, handleMainDriverChange, handleMainDriverDocChange, true)}
            </div>

            <div className="bg-white border border-slate-200 rounded-lg p-4">
                <h3 className="text-lg font-bold text-slate-800 mb-4">{translations.addAdditionalDriver}</h3>
                <div className="flex items-center space-x-4">
                    <label className="flex items-center">
                        <input type="radio" name="additionalDriver" checked={hasAdditionalDriver} onChange={() => toggleAdditionalDriver(true)} className="form-radio h-4 w-4 text-blue-600" />
                        <span className="ml-2 text-sm text-slate-700">{translations.yes}</span>
                    </label>
                    <label className="flex items-center">
                        <input type="radio" name="additionalDriver" checked={!hasAdditionalDriver} onChange={() => toggleAdditionalDriver(false)} className="form-radio h-4 w-4 text-blue-600"/>
                        <span className="ml-2 text-sm text-slate-700">{translations.no}</span>
                    </label>
                </div>
                {hasAdditionalDriver && additionalDriver && (
                    <div className="mt-4 border-t pt-4">
                         <h3 className="text-lg font-bold text-slate-800 mb-4">{translations.additionalDriver}</h3>
                        {renderDriverForm(additionalDriver, handleAdditionalDriverChange, handleAdditionalDriverDocChange, false)}
                    </div>
                )}
            </div>

             <div>
                <button
                type="submit"
                disabled={isLoading}
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-blue-400 disabled:cursor-not-allowed"
                >
                {isLoading && (
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                )}
                {translations.submitForReview}
                </button>
            </div>
        </form>
      </div>
    </div>
  );
};

export default SubmissionFormPage;