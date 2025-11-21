export interface ApiResponse<T> {
  code: number;
  message: string;
  data: T;
}

export interface PaginatedResponse<T> {
  list: T[];
  page: number;
  pageSize: number;
  total: number;
}

export type CourseStatus = 'enrolling' | 'in_progress' | 'sold_out';

export interface CourseDTO {
  id: string;
  title: string;
  subject: string;
  teacher: string;
  campus: string;
  duration: string;
  price: number;
  currency: string;
  tags: string[];
  status: CourseStatus;
  banner?: string;
}

export interface TeacherDTO {
  id: string;
  name: string;
  avatar?: string;
  subject: string;
  rating: number;
  campus: string[];
  description?: string;
}

export interface ScheduleSlotDTO {
  id: string;
  date: string;
  start: string;
  end: string;
  courseId: string;
  teacherId: string;
  capacity: number;
  booked: number;
}

