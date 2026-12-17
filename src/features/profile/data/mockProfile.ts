import type { UserProfile } from '../types/profile.types';

export const mockUserProfile = {
  id: 'user-demo-maya',
  displayName: 'Maya Chen',
  email: 'maya@example.com',
  avatarUrl: '/images/demo/artist-luna.svg',
  joinedAt: '2026-03-14T00:00:00.000Z',
} as const satisfies UserProfile;
