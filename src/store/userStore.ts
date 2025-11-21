import { create } from 'zustand';

interface GuardianContact {
  name: string;
  relation: string;
  phone: string;
}

interface UserProfile {
  id: string;
  name: string;
  avatar?: string;
  grade?: string;
  points: number;
  guardians: GuardianContact[];
}

interface UserStoreState {
  profile?: UserProfile;
  authToken?: string;
  refreshToken?: string;
  hydrateFromMock: () => void;
  refreshAuthToken: () => Promise<void>;
  reset: () => void;
}

const defaultProfile: UserProfile = {
  id: 'student-001',
  name: '欣然',
  grade: '四年级',
  points: 120,
  guardians: [
    { name: '王女士', relation: '妈妈', phone: '138****8899' },
    { name: '李先生', relation: '爸爸', phone: '139****1123' },
  ],
};

export const useUserStore = create<UserStoreState>(set => ({
  profile: undefined,
  authToken: undefined,
  refreshToken: undefined,
  hydrateFromMock: () =>
    set({
      profile: defaultProfile,
      authToken: 'mock-token',
      refreshToken: 'mock-refresh',
    }),
  refreshAuthToken: async () => {
    await new Promise<void>(resolve => setTimeout(resolve, 300));
    set({
      authToken: 'mock-token-refreshed',
    });
  },
  reset: () =>
    set({
      profile: undefined,
      authToken: undefined,
      refreshToken: undefined,
    }),
}));

