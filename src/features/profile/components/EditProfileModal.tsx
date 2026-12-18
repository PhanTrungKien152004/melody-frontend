import { useState, type FormEvent } from 'react';
import { Mail, UserRound } from 'lucide-react';

import Modal from '@/components/ui/Modal';
import Avatar from '@/components/ui/Avatar';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import type { UserProfile } from '@/features/profile/types/profile.types';

import { mockUpdateProfile } from '../data/mockProfileActions';

interface EditProfileModalProps {
  readonly profile: UserProfile;
  readonly onClose: () => void;
  readonly onSave: (updates: Pick<UserProfile, 'displayName' | 'email' | 'avatarUrl'>) => void;
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function EditProfileModal({ onClose, onSave, profile }: EditProfileModalProps) {
  const [displayName, setDisplayName] = useState(profile.displayName);
  const [email, setEmail] = useState(profile.email);
  const [avatarUrl, setAvatarUrl] = useState(profile.avatarUrl);
  const [errors, setErrors] = useState<{
    displayName?: string;
    email?: string;
    avatarUrl?: string;
  }>({});
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors = {
      avatarUrl: avatarUrl.trim() ? undefined : 'Avatar URL is required.',
      displayName: displayName.trim().length >= 2 ? undefined : 'Enter at least 2 characters.',
      email: emailPattern.test(email.trim()) ? undefined : 'Enter a valid email address.',
    };

    if (Object.values(nextErrors).some(Boolean)) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setIsLoading(true);

    try {
      await mockUpdateProfile();
      onSave({
        avatarUrl: avatarUrl.trim(),
        displayName: displayName.trim(),
        email: email.trim(),
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Modal
      description="Update the personal details shown across Melody."
      footer={
        <>
          <Button disabled={isLoading} onClick={onClose} variant="ghost">
            Cancel
          </Button>
          <Button form="edit-profile-form" isLoading={isLoading} type="submit">
            Save changes
          </Button>
        </>
      }
      onClose={onClose}
      title="Edit profile"
    >
      <form className="space-y-4" id="edit-profile-form" noValidate onSubmit={handleSubmit}>
        <div className="flex items-center gap-4 rounded-xl bg-surface-elevated p-4">
          <Avatar
            alt={displayName || profile.displayName}
            className="size-16"
            initials={displayName || profile.displayName}
            size="xl"
            src={avatarUrl}
          />
          <div>
            <p className="font-semibold text-foreground">Profile preview</p>
            <p className="mt-1 text-sm text-muted">Changes remain local to this demo.</p>
          </div>
        </div>
        <Input
          autoComplete="name"
          disabled={isLoading}
          error={errors.displayName}
          label="Display name"
          leadingIcon={<UserRound className="size-4" />}
          onChange={(event) => {
            setDisplayName(event.target.value);
            setErrors((current) => ({ ...current, displayName: undefined }));
          }}
          value={displayName}
        />
        <Input
          autoComplete="email"
          disabled={isLoading}
          error={errors.email}
          label="Email"
          leadingIcon={<Mail className="size-4" />}
          onChange={(event) => {
            setEmail(event.target.value);
            setErrors((current) => ({ ...current, email: undefined }));
          }}
          type="email"
          value={email}
        />
        <Input
          disabled={isLoading}
          error={errors.avatarUrl}
          label="Avatar URL"
          onChange={(event) => {
            setAvatarUrl(event.target.value);
            setErrors((current) => ({ ...current, avatarUrl: undefined }));
          }}
          value={avatarUrl}
        />
      </form>
    </Modal>
  );
}

export default EditProfileModal;
