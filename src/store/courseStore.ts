import { create } from 'zustand';
import type { CourseDTO } from '@api/types';

interface CourseStoreState {
  courses: CourseDTO[];
  loading: boolean;
  initialized: boolean;
  hydrateFromMock: (payload: CourseDTO[]) => void;
}

export const useCourseStore = create<CourseStoreState>(set => ({
  courses: [],
  loading: true,
  initialized: false,
  hydrateFromMock: payload =>
    set(state => {
      if (state.initialized) {
        return state;
      }
      return {
        courses: payload,
        loading: false,
        initialized: true,
      };
    }),
}));

