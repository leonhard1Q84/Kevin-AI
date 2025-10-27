
import React from 'react';
import LanguageSwitcher from './LanguageSwitcher';
import { useLanguage } from '../context/LanguageContext';

interface HeaderProps {
  showLanguageSwitcher?: boolean;
}

const Header: React.FC<HeaderProps> = ({ showLanguageSwitcher = false }) => {
  const { translations } = useLanguage();
  return (
    <header className="p-4 border-b bg-slate-50">
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-600" viewBox="0 0 20 20" fill="currentColor">
            <path d="M5.5 16a3.5 3.5 0 01-.369-6.98 4 4 0 117.739 0 3.5 3.5 0 01-7.37 0zM13.5 12a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
            <path d="M5 12a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
          </svg>
          <h1 className="text-xl font-bold text-slate-800">{translations.brandName}</h1>
        </div>
        {showLanguageSwitcher && <LanguageSwitcher />}
      </div>
    </header>
  );
};

export default Header;
