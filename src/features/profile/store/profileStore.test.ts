import { beforeEach, describe, expect, it } from 'vitest';

import { useProfileStore } from './profileStore';

function resetProfileStore() {
  useProfileStore.setState(useProfileStore.getInitialState(), true);
}

describe('profileStore', () => {
  beforeEach(resetProfileStore);

  it('updates the shared profile used by the shell and home greeting', () => {
    const originalProfile = useProfileStore.getState().profile;

    useProfileStore.getState().updateProfile({
      avatarUrl: '/images/new-avatar.svg',
      displayName: 'Alex Morgan',
      email: 'alex@melody.app',
    });

    expect(useProfileStore.getState().profile).toEqual({
      ...originalProfile,
      avatarUrl: '/images/new-avatar.svg',
      displayName: 'Alex Morgan',
      email: 'alex@melody.app',
    });
  });
});
