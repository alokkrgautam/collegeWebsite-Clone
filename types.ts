export interface Notice {
  id: string;
  date: string;
  title: string;
  link: string;
  isNew?: boolean;
  content?: string;
}

export interface NavItem {
  label: string;
  id: string;
  subItems?: { label: string; id: string; page: string; param?: string }[];
  page?: string;
}

export interface FacultyMember {
  id: string;
  name: string;
  designation: string;
  department: string;
  image: string;
  email: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  students: string[];
  image?: string;
  tags?: string[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export enum RequestStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}

export type PageType = 'home' | 'department' | 'results' | 'login' | 'placement' | 'contact' | 'notices' | 'dashboard' | 'virtual-tour';

export interface DepartmentData {
  id: string;
  name: string;
  image: string;
  hod: string;
  description: string;
  labs: string[];
  faculty: FacultyMember[];
  projects?: Project[];
}

export interface StudentResult {
  roll: string;
  name: string;
  sem: string;
  sgpa: string;
  cgpa: string;
  remarks: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'faculty';
  avatar: string;
  department: string;
  semester?: string;
}

export interface TimetableEntry {
  time: string;
  subject: string;
  code: string;
  room: string;
  faculty: string;
  type: 'Lecture' | 'Lab' | 'Tutorial';
}

export interface Assignment {
  id: string;
  subject: string;
  title: string;
  dueDate: string;
  status: 'Pending' | 'Submitted' | 'Overdue';
}

export interface AttendanceRecord {
  subject: string;
  total: number;
  attended: number;
  percentage: number;
}
