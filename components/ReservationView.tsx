
import React, { useState } from 'react';
import { ClassroomInfo, Reservation } from '../types';

interface ReservationViewProps {
  classroom: ClassroomInfo;
  onAddReservation: (reservation: Omit<Reservation, 'id'>) => void;
  onBack: () => void;
}

const ReservationView: React.FC<ReservationViewProps> = ({ classroom, onAddReservation, onBack }) => {
  const [date, setDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [startTime, setStartTime] = useState<string>('09:00');
  const [endTime, setEndTime] = useState<string>('10:00');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!date || !startTime || !endTime || endTime <= startTime) {
      alert('有効な日時を入力してください。終了時間は開始時間より後に設定する必要があります。');
      return;
    }

    onAddReservation({
      classroomId: classroom.id,
      classroomName: classroom.name,
      date,
      startTime,
      endTime,
    });
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-2xl">
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-muted-blue-800">教室予約</h2>
        <p className="text-muted-blue-600 mt-1">
          <span className="font-semibold">{classroom.name}</span> を予約します。
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-1">
            日付
          </label>
          <input
            type="date"
            id="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            min={new Date().toISOString().split('T')[0]}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-muted-blue-500 focus:border-muted-blue-500"
            required
          />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="start-time" className="block text-sm font-medium text-gray-700 mb-1">
              開始時間
            </label>
            <input
              type="time"
              id="start-time"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-muted-blue-500 focus:border-muted-blue-500"
              required
            />
          </div>
          <div>
            <label htmlFor="end-time" className="block text-sm font-medium text-gray-700 mb-1">
              終了時間
            </label>
            <input
              type="time"
              id="end-time"
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-muted-blue-500 focus:border-muted-blue-500"
              required
            />
          </div>
        </div>
        
        <div className="flex items-center justify-end space-x-4 pt-4">
          <button
            type="button"
            onClick={onBack}
            className="px-6 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-muted-blue-500 transition-colors"
          >
            マップに戻る
          </button>
          <button
            type="submit"
            className="px-6 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-muted-blue-600 hover:bg-muted-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-muted-blue-500 transition-colors"
          >
            予約する
          </button>
        </div>
      </form>
    </div>
  );
};

export default ReservationView;
