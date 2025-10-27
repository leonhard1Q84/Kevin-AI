import React, { useState } from 'react';
import Header from '../components/Header';
import { useLanguage } from '../context/LanguageContext';
import { Order } from '../types';

interface LoginPageProps {
  onLoginSuccess: () => void;
  mockOrder: Order;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess, mockOrder }) => {
  const [confirmation, setConfirmation] = useState('');
  const [lastName, setLastName] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { translations } = useLanguage();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      if (
        confirmation.toLowerCase() === mockOrder.confirmationNumber.toLowerCase() &&
        lastName.toLowerCase() === mockOrder.lastName.toLowerCase()
      ) {
        onLoginSuccess();
      } else {
        setError(translations.infoMismatch);
      }
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="flex flex-col h-full">
      <Header showLanguageSwitcher={true} />
      <div className="p-6 flex-grow">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-slate-800">{translations.onlineCheckIn}</h2>
          <p className="text-slate-500 mt-1">{translations.saveTime}</p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="confirmation" className="block text-sm font-medium text-slate-700">
              {translations.confirmationNumber}
            </label>
            <input
              type="text"
              id="confirmation"
              value={confirmation}
              onChange={(e) => setConfirmation(e.target.value)}
              className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md text-sm shadow-sm placeholder-slate-400
                         focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label htmlFor="lastName" className="block text-sm font-medium text-slate-700">
              {translations.lastName}
            </label>
            <input
              type="text"
              id="lastName"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md text-sm shadow-sm placeholder-slate-400
                         focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              required
            />
          </div>
          
          {error && <p className="text-sm text-red-600 text-center">{error}</p>}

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
              {translations.submit}
            </button>
          </div>
        </form>
      </div>

      <footer className="p-4 text-center text-xs text-slate-400 border-t bg-slate-50">
        © {new Date().getFullYear()} {translations.brandName}
      </footer>
    </div>
  );
};

export default LoginPage;