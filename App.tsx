
import React, { useState, useMemo, useCallback } from 'react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import LoginPage from './pages/LoginPage';
import StatusPage from './pages/StatusPage';
import SubmissionFormPage from './pages/SubmissionFormPage';
import ConfirmationPage from './pages/ConfirmationPage';
import { CheckInStatus, Order, Driver, DocumentData } from './types';

const MOCK_ORDER_INITIAL: Order = {
  confirmationNumber: 'WMQ677027',
  lastName: 'Clarkson',
  pickupDetails: {
    location: 'Tsukiji Ginza East APA Hotel',
    dateTime: 'JUN 23 10:00PM',
  },
  dropoffDetails: {
    location: 'Tsukiji Ginza East APA Hotel',
    dateTime: 'JUN 25 10:00PM',
  },
  vehicle: 'Toyota Aqua',
  checkInStatus: CheckInStatus.NOT_SUBMITTED,
  rejectionReason: '',
  mainDriver: {
    firstName: '',
    lastName: 'Clarkson',
    documents: {},
  },
  additionalDriver: null,
};

const AppContent: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [currentView, setCurrentView] = useState<'login' | 'status' | 'form' | 'confirmation'>('login');
  const [order, setOrder] = useState<Order>(MOCK_ORDER_INITIAL);

  const { translations } = useLanguage();

  const handleLoginSuccess = useCallback(() => {
    setIsAuthenticated(true);
    setCurrentView('status');
  }, []);

  const handleStartCheckIn = useCallback(() => {
    setCurrentView('form');
  }, []);
  
  const handleReSubmit = useCallback(() => {
    setOrder(prev => ({...prev, rejectionReason: ''}));
    setCurrentView('form');
  }, []);

  const handleSubmitDocuments = useCallback((mainDriver: Driver, additionalDriver: Driver | null) => {
    console.log('Submitting documents:', { mainDriver, additionalDriver });
    setOrder(prev => ({
      ...prev,
      mainDriver,
      additionalDriver,
      checkInStatus: CheckInStatus.PENDING,
    }));
    // Simulate API call
    setTimeout(() => {
      setCurrentView('confirmation');
      // Simulate review process
      setTimeout(() => {
        // Randomly approve or reject
        const isApproved = Math.random() > 0.3; 
        if(isApproved) {
            setOrder(prev => ({ ...prev, checkInStatus: CheckInStatus.APPROVED }));
        } else {
            setOrder(prev => ({ ...prev, checkInStatus: CheckInStatus.REJECTED, rejectionReason: translations.rejectionReasonMock }));
        }
      }, 5000);
    }, 1000);
  }, [translations.rejectionReasonMock]);

  const handleBackToStatus = useCallback(() => {
    setCurrentView('status');
  }, []);

  const renderView = () => {
    if (!isAuthenticated) {
      return <LoginPage onLoginSuccess={handleLoginSuccess} mockOrder={order} />;
    }

    switch (currentView) {
      case 'status':
        return <StatusPage order={order} onStartCheckIn={handleStartCheckIn} onReSubmit={handleReSubmit} />;
      case 'form':
        return <SubmissionFormPage order={order} onSubmit={handleSubmitDocuments} onBack={handleBackToStatus} />;
      case 'confirmation':
        return <ConfirmationPage onBackToStatus={handleBackToStatus} />;
      default:
        return <LoginPage onLoginSuccess={handleLoginSuccess} mockOrder={order} />;
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen font-sans">
      <main className="max-w-md mx-auto bg-white shadow-lg min-h-screen">
        {renderView()}
      </main>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}

export default App;
