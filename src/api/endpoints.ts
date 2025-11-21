export const API_ENDPOINTS = {
  courses: '/courses',
  courseDetail: (id: string) => `/courses/${id}`,
  teachers: '/teachers',
  schedules: '/schedules',
  profile: '/me',
  bookings: '/bookings',
};

export type ApiEndpointKey = keyof typeof API_ENDPOINTS;

