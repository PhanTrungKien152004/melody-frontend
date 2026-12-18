import { create } from 'zustand';

import { mockUserProfile } from '../data/mockProfile';
import type { UserProfile } from '../types/profile.types';

interface ProfileState {
  readonly profile: UserProfile;
  readonly updateProfile: (
    updates: Pick<UserProfile, 'displayName' | 'email' | 'avatarUrl'>,
  ) => void;
}

export const useProfileStore = create<ProfileState>((set) => ({
  profile: mockUserProfile,
  updateProfile: (updates) =>
    set((state) => ({
      profile: { ...state.profile, ...updates },
    })),
}));
