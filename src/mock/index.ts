import courses from '../../__MOCK__/courses.json';
import teachers from '../../__MOCK__/teachers.json';
import schedule from '../../__MOCK__/schedule.json';
import type { CourseDTO, TeacherDTO, ScheduleSlotDTO } from '@api/types';

export const mockCourses = courses as CourseDTO[];
export const mockTeachers = teachers as TeacherDTO[];
export const mockSchedule = schedule as ScheduleSlotDTO[];

