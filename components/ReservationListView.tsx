import React, { useState, useMemo } from 'react';
import { Reservation, ClassroomInfo } from '../types';

interface ReservationListViewProps {
  reservations: Reservation[];
  classrooms: ClassroomInfo[];
  onCancelReservation: (reservationId: string) => void;
  onBack: () => void;
}

const ReservationListView: React.FC<ReservationListViewProps> = ({ reservations, classrooms, onCancelReservation, onBack }) => {
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedClassroom, setSelectedClassroom] = useState<string>('');
  const [startTimeFilter, setStartTimeFilter] = useState<string>('');
  const [endTimeFilter, setEndTimeFilter] = useState<string>('');

  const classroomNames = useMemo(() => {
    const names = new Set(classrooms.map(c => c.name).filter(name => !['Hallway', 'Lounge', 'Library'].includes(name)));
    return Array.from(names).sort();
  }, [classrooms]);

  const filteredReservations = useMemo(() => {
    return reservations
      .filter(reservation => {
        const dateMatch = !selectedDate || reservation.date === selectedDate;
        const classroomMatch = !selectedClassroom || reservation.classroomName === selectedClassroom;

        // 時間フィルターのロジック
        // 指定した時間範囲に少しでも重なる予約を抽出
        const filterStart = startTimeFilter || '00:00';
        const filterEnd = endTimeFilter || '23:59';
        const timeMatch = reservation.startTime < filterEnd && reservation.endTime > filterStart;

        return dateMatch && classroomMatch && timeMatch;
      })
      .slice() // Create a shallow copy for sorting
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime() || a.startTime.localeCompare(b.startTime));
  }, [reservations, selectedDate, selectedClassroom, startTimeFilter, endTimeFilter]);


  return (
    <div className="max-w-4xl mx-auto bg-white p-6 sm:p-8 rounded-xl shadow-2xl">
      <div className="flex justify-between items-center mb-6 border-b pb-4">
        <h2 className="text-3xl font-bold text-muted-blue-800">予約一覧</h2>
        <button
          type="button"
          onClick={onBack}
          className="px-6 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-muted-blue-500 transition-colors"
        >
          マップに戻る
        </button>
      </div>

      {/* Filter Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6 p-4 bg-muted-blue-50 rounded-lg border border-muted-blue-100">
        <div className="min-w-[150px]">
          <label htmlFor="date-filter" className="block text-sm font-medium text-gray-700 mb-1">
            日付
          </label>
          <div className="flex items-center">
            <input
              type="date"
              id="date-filter"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-muted-blue-500 focus:border-muted-blue-500"
            />
             {selectedDate && <button onClick={() => setSelectedDate('')} className="ml-2 text-sm text-gray-500 hover:text-gray-700" title="クリア">×</button>}
          </div>
        </div>
        <div className="min-w-[150px]">
          <label htmlFor="classroom-filter" className="block text-sm font-medium text-gray-700 mb-1">
            教室名
          </label>
          <select
            id="classroom-filter"
            value={selectedClassroom}
            onChange={(e) => setSelectedClassroom(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-muted-blue-500 focus:border-muted-blue-500 bg-white"
          >
            <option value="">すべての教室</option>
            {classroomNames.map(name => (
              <option key={name} value={name}>{name}</option>
            ))}
          </select>
        </div>
        <div className="min-w-[120px]">
            <label htmlFor="start-time-filter" className="block text-sm font-medium text-gray-700 mb-1">
              開始時間
            </label>
            <input
              type="time"
              id="start-time-filter"
              value={startTimeFilter}
              onChange={(e) => setStartTimeFilter(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-muted-blue-500 focus:border-muted-blue-500"
            />
        </div>
        <div className="min-w-[120px]">
            <label htmlFor="end-time-filter" className="block text-sm font-medium text-gray-700 mb-1">
              終了時間
            </label>
            <input
              type="time"
              id="end-time-filter"
              value={endTimeFilter}
              onChange={(e) => setEndTimeFilter(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-muted-blue-500 focus:border-muted-blue-500"
            />
        </div>
      </div>


      {reservations.length === 0 ? (
        <div className="text-center py-10">
          <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <h3 className="mt-2 text-sm font-medium text-gray-900">予約はありません</h3>
          <p className="mt-1 text-sm text-gray-500">マップから利用可能な教室を予約してください。</p>
        </div>
      ) : filteredReservations.length === 0 ? (
        <div className="text-center py-10">
            <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
             <h3 className="mt-2 text-sm font-medium text-gray-900">該当する予約はありません</h3>
             <p className="mt-1 text-sm text-gray-500">検索条件を変更してください。</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredReservations.map(reservation => (
              <div key={reservation.id} className="p-4 bg-muted-blue-50 rounded-lg shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <p className="font-bold text-lg text-muted-blue-900">{reservation.classroomName}</p>
                  <p className="text-sm text-muted-blue-700">
                    {new Date(reservation.date).toLocaleDateString('ja-JP', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'short' })}
                  </p>
                  <p className="text-sm text-gray-600 font-mono">{reservation.startTime} - {reservation.endTime}</p>
                </div>
                <button
                  onClick={() => onCancelReservation(reservation.id)}
                  className="px-4 py-2 border border-red-300 rounded-md text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors self-start sm:self-center"
                >
                  キャンセル
                </button>
              </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ReservationListView;