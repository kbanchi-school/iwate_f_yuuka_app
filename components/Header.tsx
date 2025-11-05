import React from 'react';

interface HeaderProps {
  onNavigate: (view: 'map' | 'reservationList') => void;
  activeView: 'map' | 'reservation' | 'reservationList';
}

const Header: React.FC<HeaderProps> = ({ onNavigate, activeView }) => {
  const getNavButtonClasses = (viewName: 'map' | 'reservationList') => {
    const baseClasses = "px-4 py-2 text-sm font-medium rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-muted-blue-600 focus:ring-white";
    
    // 予約画面表示中は「校内マップ」をアクティブに見せる
    const isActive = activeView === viewName || (activeView === 'reservation' && viewName === 'map');

    if (isActive) {
      return `${baseClasses} bg-muted-blue-700 text-white`;
    }
    return `${baseClasses} text-muted-blue-200 hover:bg-muted-blue-500 hover:text-white`;
  };

  return (
    <header className="bg-muted-blue-600 shadow-md">
      <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-white tracking-wider">
              いただきます
            </h1>
            <p className="text-muted-blue-200">教室予約システム</p>
          </div>
          <nav className="flex space-x-2 sm:space-x-4">
            <button onClick={() => onNavigate('map')} className={getNavButtonClasses('map')}>
              校内マップ
            </button>
            <button onClick={() => onNavigate('reservationList')} className={getNavButtonClasses('reservationList')}>
              予約一覧
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
