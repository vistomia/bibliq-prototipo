import React from 'react';
import { Bell, AlertTriangle } from 'lucide-react';
import { MOCK_NOTIFICATIONS, formatCurrency } from '../../utils/mockData';
interface FinesNotificationsProps {
  isKidsMode?: boolean;
}
export function FinesNotifications({
  isKidsMode = false
}: FinesNotificationsProps) {
  const notifications = MOCK_NOTIFICATIONS.filter(n => n.userId === 'u1');
  const totalFines = 12.5; // Mocked total from loans
  return <div className="space-y-6">
      {/* Fines Summary Card */}
      {totalFines > 0 && <div className={`${isKidsMode ? 'bg-red-50 border-red-200' : 'bg-gradient-to-r from-red-900/50 to-red-800/30'} border ${isKidsMode ? 'border' : 'border-red-500/30'} rounded-xl p-6 shadow-lg`}>
          <div className="flex items-center justify-between">
            <div>
              <h3 className={`font-medium mb-1 ${isKidsMode ? 'text-red-800' : 'text-red-200'}`}>
                Multas Pendentes
              </h3>
              <p className={`text-3xl font-bold ${isKidsMode ? 'text-red-900' : 'text-white'}`}>
                {formatCurrency(totalFines)}
              </p>
            </div>
            <div className={`${isKidsMode ? 'bg-red-100' : 'bg-red-500/20'} p-3 rounded-full`}>
              <AlertTriangle className={`w-8 h-8 ${isKidsMode ? 'text-red-600' : 'text-red-500'}`} />
            </div>
          </div>
          <button className={`mt-4 w-full py-2 ${isKidsMode ? 'bg-red-600 hover:bg-red-700' : 'bg-red-600 hover:bg-red-700'} text-white rounded-md text-sm font-medium transition-colors`}>
            Pagar Agora
          </button>
        </div>}

      {/* Notifications List */}
      <div className={`${isKidsMode ? 'bg-white border border-gray-200' : 'bg-[#1a1a1a]'} rounded-xl p-6 shadow-lg`}>
        <h2 className={`text-xl font-bold mb-6 flex items-center ${isKidsMode ? 'text-gray-900' : 'text-white'}`}>
          <Bell className={`mr-2 ${isKidsMode ? 'text-[#67b649]' : 'text-yellow-400'}`} />
          Notificações
        </h2>

        <div className="space-y-4">
          {notifications.map(notification => <div key={notification.id} className={`p-4 rounded-lg border-l-4 ${notification.type === 'FINE' ? isKidsMode ? 'border-red-400 bg-red-50' : 'border-red-500 bg-red-900/10' : notification.type === 'DUE_SOON' ? isKidsMode ? 'border-yellow-400 bg-yellow-50' : 'border-yellow-500 bg-yellow-900/10' : isKidsMode ? 'border-blue-400 bg-blue-50' : 'border-blue-500 bg-blue-900/10'}`}>
              <div className="flex justify-between items-start">
                <h4 className={`font-medium ${isKidsMode ? 'text-gray-900' : 'text-white'}`}>
                  {notification.title}
                </h4>
                <span className={`text-xs ${isKidsMode ? 'text-gray-500' : 'text-gray-500'}`}>
                  {notification.date.toLocaleDateString()}
                </span>
              </div>
              <p className={`text-sm mt-1 ${isKidsMode ? 'text-gray-700' : 'text-gray-400'}`}>
                {notification.message}
              </p>
            </div>)}
        </div>
      </div>
    </div>;
}