
import React from 'react';
import { ClassroomInfo, ClassroomStatus } from '../types';
import Classroom from './Classroom';

interface CampusMapViewProps {
  classrooms: ClassroomInfo[];
  onSelectClassroom: (classroom: ClassroomInfo) => void;
}

const LegendItem: React.FC<{ color: string; label: string }> = ({ color, label }) => (
  <div className="flex items-center space-x-2">
    <div className={`w-5 h-5 rounded-full ${color}`}></div>
    <span className="text-sm text-gray-600">{label}</span>
  </div>
);

const CampusMapView: React.FC<CampusMapViewProps> = ({ classrooms, onSelectClassroom }) => {
  const isReservable = (classroom: ClassroomInfo) => 
    !['Hallway', 'Lounge', 'Library'].includes(classroom.name);

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <div className="flex flex-wrap gap-4 items-center justify-between mb-6 border-b pb-4">
        <h2 className="text-2xl font-bold text-muted-blue-800">校内マップ</h2>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <LegendItem color="bg-green-400" label="利用可能" />
          <LegendItem color="bg-yellow-400" label="利用中" />
          <LegendItem color="bg-muted-blue-400" label="予約済み" />
          <LegendItem color="bg-gray-300" label="共用エリア" />
        </div>
      </div>
      
      <div className="relative w-full aspect-[16/9] bg-muted-blue-100 rounded-md border-2 border-muted-blue-200 overflow-hidden">
        {classrooms.map(classroom => (
          <Classroom 
            key={classroom.id} 
            classroom={classroom} 
            onSelect={isReservable(classroom) ? onSelectClassroom : () => {}}
            isInteractive={isReservable(classroom)}
          />
        ))}
      </div>
      <p className="text-center mt-4 text-muted-blue-600">利用可能な教室をクリックして予約してください。</p>
    </div>
  );
};

export default CampusMapView;
