
import { ClassroomInfo, ClassroomStatus } from './types';

export const CLASSROOM_DATA: ClassroomInfo[] = [
  // Building A - Floor 1
  {
    id: 'a101',
    name: 'A-101',
    building: 'Building A',
    floor: 1,
    capacity: 30,
    status: ClassroomStatus.AVAILABLE,
    position: { top: '5%', left: '5%', width: '20%', height: '20%' },
  },
  {
    id: 'a102',
    name: 'A-102',
    building: 'Building A',
    floor: 1,
    capacity: 25,
    status: ClassroomStatus.IN_USE,
    position: { top: '5%', left: '27%', width: '20%', height: '20%' },
  },
  {
    id: 'a103',
    name: 'A-103',
    building: 'Building A',
    floor: 1,
    capacity: 40,
    status: ClassroomStatus.AVAILABLE,
    position: { top: '35%', left: '5%', width: '42%', height: '15%' },
  },

  // Building B - Floor 1
  {
    id: 'b101',
    name: 'B-101',
    building: 'Building B',
    floor: 1,
    capacity: 50,
    status: ClassroomStatus.RESERVED,
    position: { top: '5%', left: '55%', width: '40%', height: '20%' },
  },
  {
    id: 'b102',
    name: 'B-102',
    building: 'Building B',
    floor: 1,
    capacity: 30,
    status: ClassroomStatus.AVAILABLE,
    position: { top: '30%', left: '55%', width: '18%', height: '30%' },
  },
  {
    id: 'b103',
    name: 'B-103',
    building: 'Building B',
    floor: 1,
    capacity: 30,
    status: ClassroomStatus.AVAILABLE,
    position: { top: '30%', left: '77%', width: '18%', height: '30%' },
  },

  // Common Areas
  {
    id: 'hallway-1',
    name: 'Hallway',
    building: 'Corridor',
    floor: 1,
    capacity: 0,
    status: ClassroomStatus.IN_USE,
    position: { top: '65%', left: '5%', width: '90%', height: '10%' },
  },
  {
    id: 'lounge',
    name: 'Lounge',
    building: 'Common Area',
    floor: 1,
    capacity: 20,
    status: ClassroomStatus.IN_USE,
    position: { top: '80%', left: '5%', width: '40%', height: '15%' },
  },
  {
    id: 'library',
    name: 'Library',
    building: 'Common Area',
    floor: 1,
    capacity: 100,
    status: ClassroomStatus.IN_USE,
    position: { top: '80%', left: '55%', width: '40%', height: '15%' },
  },
];
