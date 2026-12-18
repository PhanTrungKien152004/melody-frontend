import { KeyRound, Pencil } from 'lucide-react';

import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import type { UserProfile } from '../types/profile.types';

interface AccountSettingsPanelProps {
  readonly profile: UserProfile;
  readonly onChangePassword: () => void;
  readonly onEditProfile: () => void;
}

function AccountSettingsPanel({
  onChangePassword,
  onEditProfile,
  profile,
}: AccountSettingsPanelProps) {
  return (
    <section
      className="rounded-2xl border border-border bg-surface p-4 sm:p-5"
      aria-labelledby="account-settings-heading"
    >
      <h2 className="text-lg font-bold" id="account-settings-heading">
        Account
      </h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <Input disabled label="Display name" value={profile.displayName} />
        <Input disabled label="Email" type="email" value={profile.email} />
      </div>
      <div className="mt-4 flex flex-wrap gap-3">
        <Button
          leadingIcon={<Pencil className="size-4" />}
          onClick={onEditProfile}
          size="sm"
          variant="outline"
        >
          Edit profile
        </Button>
        <Button
          leadingIcon={<KeyRound className="size-4" />}
          onClick={onChangePassword}
          size="sm"
          variant="outline"
        >
          Change password
        </Button>
      </div>
    </section>
  );
}

export default AccountSettingsPanel;
