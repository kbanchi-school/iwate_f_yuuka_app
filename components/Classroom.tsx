import React from 'react';
import { ClassroomInfo, ClassroomStatus } from '../types';

interface ClassroomProps {
  classroom: ClassroomInfo;
  onSelect: (classroom: ClassroomInfo) => void;
  isInteractive: boolean;
}

const Classroom: React.FC<ClassroomProps> = ({ classroom, onSelect, isInteractive }) => {
  const getStatusStyles = () => {
    if (!isInteractive) {
      return 'bg-gray-200 border-gray-400 text-gray-600';
    }
    switch (classroom.status) {
      case ClassroomStatus.AVAILABLE:
        return 'bg-green-100 border-green-400 text-green-800 hover:bg-green-200 hover:shadow-lg cursor-pointer';
      case ClassroomStatus.IN_USE:
        return 'bg-yellow-100 border-yellow-400 text-yellow-800 cursor-not-allowed';
      case ClassroomStatus.RESERVED:
        return 'bg-muted-blue-200 border-muted-blue-400 text-muted-blue-800 cursor-not-allowed';
      default:
        return 'bg-gray-100 border-gray-300 text-gray-500';
    }
  };

  return (
    <div
      style={{
        top: classroom.position.top,
        left: classroom.position.left,
        width: classroom.position.width,
        height: classroom.position.height,
      }}
      className={`absolute flex flex-col items-center justify-center p-2 border-2 rounded-md transition-all duration-300 ${getStatusStyles()}`}
      onClick={() => isInteractive && onSelect(classroom)}
      title={classroom.name}
    >
      <span className="font-bold text-sm sm:text-base">{classroom.name}</span>
    </div>
  );
};

export default Classroom;
