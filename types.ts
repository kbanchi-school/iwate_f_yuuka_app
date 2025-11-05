
export enum ClassroomStatus {
  AVAILABLE = 'AVAILABLE',
  IN_USE = 'IN_USE',
  RESERVED = 'RESERVED',
}

export interface ClassroomInfo {
  id: string;
  name: string;
  building: string;
  floor: number;
  capacity: number;
  status: ClassroomStatus;
  position: {
    top: string;
    left: string;
    width: string;
    height: string;
  };
}

export interface Reservation {
  id: string;
  classroomId: string;
  classroomName: string;
  date: string;
  startTime: string;
  endTime: string;
}
