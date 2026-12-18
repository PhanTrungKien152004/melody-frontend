import { useState, type FormEvent } from 'react';

import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';

import { mockChangePassword } from '../data/mockProfileActions';

interface ChangePasswordModalProps {
  readonly onClose: () => void;
  readonly onSuccess: () => void;
}

function validatePassword(password: string) {
  if (password.length < 8) return 'Use at least 8 characters.';
  if (!/[a-z]/.test(password) || !/[A-Z]/.test(password) || !/\d/.test(password)) {
    return 'Include uppercase, lowercase, and a number.';
  }

  return undefined;
}

function ChangePasswordModal({ onClose, onSuccess }: ChangePasswordModalProps) {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<{
    currentPassword?: string;
    newPassword?: string;
    confirmPassword?: string;
  }>({});
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors = {
      confirmPassword:
        confirmPassword && confirmPassword === newPassword
          ? undefined
          : 'New passwords do not match.',
      currentPassword: currentPassword ? undefined : 'Current password is required.',
      newPassword: validatePassword(newPassword),
    };

    if (Object.values(nextErrors).some(Boolean)) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setIsLoading(true);

    try {
      await mockChangePassword();
      onSuccess();
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Modal
      description="This updates only the local mock session."
      footer={
        <>
          <Button disabled={isLoading} onClick={onClose} variant="ghost">
            Cancel
          </Button>
          <Button form="change-password-form" isLoading={isLoading} type="submit">
            Update password
          </Button>
        </>
      }
      onClose={onClose}
      title="Change password"
    >
      <form className="space-y-4" id="change-password-form" noValidate onSubmit={handleSubmit}>
        <Input
          autoComplete="current-password"
          disabled={isLoading}
          error={errors.currentPassword}
          label="Current password"
          onChange={(event) => {
            setCurrentPassword(event.target.value);
            setErrors((current) => ({ ...current, currentPassword: undefined }));
          }}
          type="password"
          value={currentPassword}
        />
        <Input
          autoComplete="new-password"
          disabled={isLoading}
          error={errors.newPassword}
          label="New password"
          onChange={(event) => {
            setNewPassword(event.target.value);
            setErrors((current) => ({ ...current, newPassword: undefined }));
          }}
          type="password"
          value={newPassword}
        />
        <Input
          autoComplete="new-password"
          disabled={isLoading}
          error={errors.confirmPassword}
          label="Confirm new password"
          onChange={(event) => {
            setConfirmPassword(event.target.value);
            setErrors((current) => ({ ...current, confirmPassword: undefined }));
          }}
          type="password"
          value={confirmPassword}
        />
      </form>
    </Modal>
  );
}

export default ChangePasswordModal;
