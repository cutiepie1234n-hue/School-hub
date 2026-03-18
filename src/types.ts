export interface Student {
  id: string;
  name: string;
  email: string;
  grade: string;
  attendance: number;
}

export interface Exam {
  id: string;
  title: string;
  date: string;
  subject: string;
  class: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  date: string;
  category: 'academic' | 'event' | 'urgent';
}

export interface ScheduleItem {
  id: string;
  subject: string;
  time: string;
  room: string;
  teacher: string;
}

export interface Admission {
  id: string;
  studentName: string;
  email: string;
  phone: string;
  gradeApplyingFor: string;
  previousSchool: string;
  status: 'pending' | 'reviewed' | 'accepted' | 'rejected';
  appliedDate: string;
}
