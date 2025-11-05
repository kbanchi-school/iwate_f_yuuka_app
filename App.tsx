import React, { useState, useCallback } from 'react';
import CampusMapView from './components/CampusMapView';
import ReservationView from './components/ReservationView';
import Header from './components/Header';
import ReservationListView from './components/ReservationListView';
import { ClassroomInfo, Reservation, ClassroomStatus } from './types';
import { CLASSROOM_DATA } from './constants';

type View = 'map' | 'reservation' | 'reservationList';

// --- 初期データの設定 ---
// 他のユーザーによる予約をシミュレートするための初期データ
const initialReservations: Reservation[] = [
  {
    id: 'res-initial-1',
    classroomId: 'b101',
    classroomName: 'B-101',
    date: new Date().toISOString().split('T')[0], // 今日の日付
    startTime: '10:00',
    endTime: '12:00',
  },
];

// 初期予約に合わせて教室の状態を更新したデータ
const initialClassrooms: ClassroomInfo[] = CLASSROOM_DATA.map(classroom => {
  const isReserved = initialReservations.some(res => res.classroomId === classroom.id);
  if (isReserved) {
    return { ...classroom, status: ClassroomStatus.RESERVED };
  }
  return classroom;
});
// --- 初期データの設定ここまで ---


function App() {
  const [view, setView] = useState<View>('map');
  const [classrooms, setClassrooms] = useState<ClassroomInfo[]>(initialClassrooms);
  const [reservations, setReservations] = useState<Reservation[]>(initialReservations);
  const [selectedClassroom, setSelectedClassroom] = useState<ClassroomInfo | null>(null);

  const handleSelectClassroom = useCallback((classroom: ClassroomInfo) => {
    if (classroom.status === ClassroomStatus.AVAILABLE) {
      setSelectedClassroom(classroom);
      setView('reservation');
    }
  }, []);

  const handleBackToMap = useCallback(() => {
    setSelectedClassroom(null);
    setView('map');
  }, []);
  
  const handleNavigate = (targetView: 'map' | 'reservationList') => {
    setSelectedClassroom(null);
    setView(targetView);
  };

  const handleAddReservation = useCallback((newReservation: Omit<Reservation, 'id'>) => {
    setReservations(prev => [...prev, { ...newReservation, id: `res-${Date.now()}` }]);
    setClassrooms(prev => prev.map(c => 
      c.id === newReservation.classroomId ? { ...c, status: ClassroomStatus.RESERVED } : c
    ));
    handleBackToMap();
  }, [handleBackToMap]);

  const handleCancelReservation = useCallback((reservationId: string) => {
    const reservationToCancel = reservations.find(res => res.id === reservationId);
    if (!reservationToCancel) return;

    if (window.confirm(`${reservationToCancel.classroomName}の予約をキャンセルしますか？`)) {
        setReservations(prev => prev.filter(res => res.id !== reservationId));
        setClassrooms(prev => prev.map(c =>
            c.id === reservationToCancel.classroomId ? { ...c, status: ClassroomStatus.AVAILABLE } : c
        ));
    }
  }, [reservations]);


  return (
    <div className="bg-muted-blue-50 min-h-screen font-sans text-muted-blue-900">
      <Header onNavigate={handleNavigate} activeView={view} />
      <main className="p-4 sm:p-6 lg:p-8">
        {view === 'map' && (
          <CampusMapView classrooms={classrooms} onSelectClassroom={handleSelectClassroom} />
        )}
        {view === 'reservation' && selectedClassroom && (
          <ReservationView 
            classroom={selectedClassroom} 
            onAddReservation={handleAddReservation}
            onBack={handleBackToMap}
          />
        )}
        {view === 'reservationList' && (
            <ReservationListView
                classrooms={classrooms}
                reservations={reservations}
                onCancelReservation={handleCancelReservation}
                onBack={handleBackToMap}
            />
        )}
      </main>
    </div>
  );
}

export default App;