import { useState } from 'react';
import { CheckCircle2, LogOut, Play, UserRound } from 'lucide-react';
import { useNavigate } from 'react-router';

import Button from '@/components/ui/Button';
import FilterChip from '@/components/ui/FilterChip';
import { routePaths } from '@/lib/routes';

import AccountSettingsPanel from '../components/AccountSettingsPanel';
import ChangePasswordModal from '../components/ChangePasswordModal';
import EditProfileModal from '../components/EditProfileModal';
import PlaybackSettingsPanel from '../components/PlaybackSettingsPanel';
import { mockSignOut } from '../data/mockProfileActions';
import { useProfileStore } from '../store/profileStore';

type SettingsTab = 'account' | 'playback';

function SettingsPage() {
  const navigate = useNavigate();
  const profile = useProfileStore((state) => state.profile);
  const updateProfile = useProfileStore((state) => state.updateProfile);
  const [activeTab, setActiveTab] = useState<SettingsTab>('account');
  const [isEditing, setIsEditing] = useState(false);
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [notice, setNotice] = useState('');

  async function handleSignOut() {
    setIsSigningOut(true);
    await mockSignOut();
    navigate(routePaths.login, { replace: true });
  }

  return (
    <section className="mx-auto max-w-6xl pb-4" aria-labelledby="settings-heading">
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl" id="settings-heading">
        Settings
      </h1>

      <div
        className="mt-5 flex gap-2 rounded-xl bg-surface p-1 md:hidden"
        aria-label="Settings sections"
      >
        <FilterChip
          className="min-w-0 flex-1"
          onClick={() => setActiveTab('account')}
          selected={activeTab === 'account'}
        >
          Account
        </FilterChip>
        <FilterChip
          className="min-w-0 flex-1"
          onClick={() => setActiveTab('playback')}
          selected={activeTab === 'playback'}
        >
          Playback
        </FilterChip>
      </div>

      {notice ? (
        <p
          className="mt-4 flex items-center gap-2 rounded-xl border border-success/30 bg-success/10 px-4 py-3 text-sm text-success"
          role="status"
        >
          <CheckCircle2 className="size-4" /> {notice}
        </p>
      ) : null}

      <div className="mt-5 grid gap-5 md:grid-cols-[13rem_minmax(0,1fr)]">
        <nav
          className="hidden h-fit rounded-2xl border border-border bg-surface p-2 md:grid"
          aria-label="Settings sections"
        >
          <a
            className="flex items-center gap-3 rounded-xl bg-primary/25 px-4 py-3 font-semibold text-foreground"
            href="#account-settings-heading"
          >
            <UserRound className="size-5 text-primary-light" /> Account
          </a>
          <a
            className="flex items-center gap-3 rounded-xl px-4 py-3 text-muted hover:bg-surface-elevated hover:text-foreground"
            href="#playback-settings-heading"
          >
            <Play className="size-5" /> Playback
          </a>
        </nav>

        <div className="grid gap-4">
          <div className={activeTab === 'account' ? 'block' : 'hidden md:block'}>
            <AccountSettingsPanel
              profile={profile}
              onChangePassword={() => setIsChangingPassword(true)}
              onEditProfile={() => setIsEditing(true)}
            />
          </div>
          <div className={activeTab === 'playback' ? 'block' : 'hidden md:block'}>
            <PlaybackSettingsPanel />
          </div>
          <section
            className="rounded-2xl border border-danger/25 bg-surface p-4 sm:p-5"
            aria-labelledby="sign-out-heading"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-bold" id="sign-out-heading">
                  Sign out
                </h2>
                <p className="mt-1 text-sm text-muted">
                  End this mock session and return to the sign in page.
                </p>
              </div>
              <Button
                className="text-danger"
                isLoading={isSigningOut}
                leadingIcon={<LogOut className="size-4" />}
                onClick={handleSignOut}
                size="sm"
                variant="outline"
              >
                Sign out
              </Button>
            </div>
          </section>
        </div>
      </div>

      {isEditing ? (
        <EditProfileModal
          profile={profile}
          onClose={() => setIsEditing(false)}
          onSave={(updates) => {
            updateProfile(updates);
            setIsEditing(false);
            setNotice('Profile updated successfully.');
          }}
        />
      ) : null}
      {isChangingPassword ? (
        <ChangePasswordModal
          onClose={() => setIsChangingPassword(false)}
          onSuccess={() => {
            setIsChangingPassword(false);
            setNotice('Password changed successfully.');
          }}
        />
      ) : null}
    </section>
  );
}

export default SettingsPage;
