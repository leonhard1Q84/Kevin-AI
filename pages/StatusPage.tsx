import React, { useState } from 'react';
import Header from '../components/Header';
import { useLanguage } from '../context/LanguageContext';
import { Order, CheckInStatus } from '../types';

interface StatusPageProps {
  order: Order;
  onStartCheckIn: () => void;
  onReSubmit: () => void;
}

const StatusPage: React.FC<StatusPageProps> = ({ order, onStartCheckIn, onReSubmit }) => {
  const { translations } = useLanguage();
  const [agreed, setAgreed] = useState(false);

  const renderStatusCard = () => {
    switch (order.checkInStatus) {
      case CheckInStatus.NOT_SUBMITTED:
        return (
          <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
            <h3 className="font-bold text-blue-800">{translations.checkInStatus}</h3>
            <p className="mt-1 text-sm text-blue-700">{translations.notSubmittedMessage}</p>
            
            <div className="flex items-start mt-4">
                <div className="flex items-center h-5">
                <input
                    id="agree"
                    name="agree"
                    type="checkbox"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    className="focus:ring-blue-500 h-4 w-4 text-blue-600 border-gray-300 rounded"
                />
                </div>
                <div className="ml-3 text-sm">
                <label htmlFor="agree" className="font-medium text-slate-700">
                    {translations.agreeToTerms}{' '}
                    <a href="#" className="text-blue-600 hover:text-blue-500 underline">{translations.privacyPolicy}</a>{' '}
                    {translations.and}{' '}
                    <a href="#" className="text-blue-600 hover:text-blue-500 underline">{translations.termsOfUse}</a>.
                </label>
                </div>
            </div>

            <button
              onClick={onStartCheckIn}
              disabled={!agreed}
              className="mt-4 w-full bg-blue-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors disabled:bg-blue-300 disabled:cursor-not-allowed"
            >
              {translations.startCheckIn}
            </button>
          </div>
        );
      case CheckInStatus.PENDING:
        return (
          <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded-r-lg">
            <h3 className="font-bold text-yellow-800">{translations.pending}</h3>
            <p className="mt-1 text-sm text-yellow-700">{translations.pendingMessage}</p>
          </div>
        );
      case CheckInStatus.APPROVED:
        return (
          <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded-r-lg">
            <h3 className="font-bold text-green-800">{translations.approved}</h3>
            <p className="mt-1 text-sm text-green-700">{translations.approvedMessage}</p>
          </div>
        );
      case CheckInStatus.REJECTED:
        return (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg">
            <h3 className="font-bold text-red-800">{translations.rejected}</h3>
            {order.rejectionReason && (
              <div className="mt-2 text-sm text-red-700">
                <p className="font-semibold">{translations.rejectionReason}:</p>
                <p>{order.rejectionReason}</p>
              </div>
            )}
            <button
              onClick={onReSubmit}
              className="mt-4 w-full bg-red-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-red-700 transition-colors"
            >
              {translations.reSubmit}
            </button>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col h-full">
      <Header showLanguageSwitcher={true} />
      <div className="p-6 flex-grow">
        <div className="text-center mb-6">
          <h2 className="text-xl font-bold text-slate-800">{`${translations.dear} ${order.lastName},`}</h2>
          <p className="text-slate-600 mt-2 font-semibold">{translations.skipTheLine}</p>
          <p className="text-slate-500 text-sm">{translations.takesMinutes}</p>
        </div>

        <div className="space-y-6">
          {renderStatusCard()}

          <div className="bg-white border border-slate-200 rounded-lg p-4">
            <h3 className="font-bold text-slate-800 mb-4">{translations.yourReservation}</h3>
            <div className="space-y-4 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">{translations.confirmationNumber}:</span>
                <span className="font-medium text-slate-700">{order.confirmationNumber}</span>
              </div>
              <hr/>
              <div>
                <p className="text-slate-500 font-semibold mb-2">{translations.pickupDetails}:</p>
                <div className="flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-400 mr-2 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 20l-4.95-5.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                    </svg>
                    <p className="font-medium text-slate-700">{order.pickupDetails.location}</p>
                </div>
                <div className="flex items-center mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-400 mr-2 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.414-1.414L11 10.586V6z" clipRule="evenodd" />
                    </svg>
                    <p className="text-slate-600">{order.pickupDetails.dateTime}</p>
                </div>
              </div>
              <hr/>
              <div>
                <p className="text-slate-500 font-semibold mb-2">{translations.dropoffDetails}:</p>
                <div className="flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-400 mr-2 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 20l-4.95-5.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                    </svg>
                    <p className="font-medium text-slate-700">{order.dropoffDetails.location}</p>
                </div>
                <div className="flex items-center mt-1">
                     <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-400 mr-2 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.414-1.414L11 10.586V6z" clipRule="evenodd" />
                    </svg>
                    <p className="text-slate-600">{order.dropoffDetails.dateTime}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
       <footer className="p-4 text-center text-xs text-slate-400 border-t bg-slate-50">
        © {new Date().getFullYear()} {translations.brandName}
      </footer>
    </div>
  );
};

export default StatusPage;