
import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import Header from '../components/Header';

interface ConfirmationPageProps {
  onBackToStatus: () => void;
}

const ConfirmationPage: React.FC<ConfirmationPageProps> = ({ onBackToStatus }) => {
  const { translations } = useLanguage();

  return (
    <div className="flex flex-col h-full">
        <Header showLanguageSwitcher={false} />
        <div className="p-6 flex-grow flex flex-col justify-center items-center text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
            </div>

            <h2 className="text-2xl font-bold text-slate-800">{translations.submissionSuccessful}</h2>
            <p className="text-slate-500 mt-2 max-w-sm">{translations.weAreReviewing}</p>

            <button
                onClick={onBackToStatus}
                className="mt-8 w-full max-w-xs bg-blue-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors"
            >
                {translations.backToStatus}
            </button>
        </div>
         <footer className="p-4 text-center text-xs text-slate-400 border-t bg-slate-50">
            © {new Date().getFullYear()} {translations.brandName}
        </footer>
    </div>
  );
};

export default ConfirmationPage;
