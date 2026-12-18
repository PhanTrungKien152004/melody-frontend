export const mockAuthAccount = {
  displayName: 'Maya Chen',
  email: 'maya@melody.app',
  password: 'Melody123!',
} as const;

const mockDelayMilliseconds = 650;

function waitForMockResponse() {
  return new Promise<void>((resolve) => {
    window.setTimeout(resolve, mockDelayMilliseconds);
  });
}

export async function mockSignIn(email: string, password: string) {
  await waitForMockResponse();

  if (
    email.trim().toLocaleLowerCase() !== mockAuthAccount.email ||
    password !== mockAuthAccount.password
  ) {
    throw new Error('Email or password is incorrect. Try the demo account below.');
  }

  return { displayName: mockAuthAccount.displayName, email: mockAuthAccount.email };
}

export async function mockCreateAccount(email: string) {
  await waitForMockResponse();

  if (email.trim().toLocaleLowerCase() === mockAuthAccount.email) {
    throw new Error('An account with this email already exists. Try signing in instead.');
  }
}

export async function mockRequestPasswordReset() {
  await waitForMockResponse();
}

export async function mockResetPassword() {
  await waitForMockResponse();
}
