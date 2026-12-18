const mockDelayMilliseconds = 550;

function waitForMockResponse() {
  return new Promise<void>((resolve) => {
    window.setTimeout(resolve, mockDelayMilliseconds);
  });
}

export async function mockUpdateProfile() {
  await waitForMockResponse();
}

export async function mockChangePassword() {
  await waitForMockResponse();
}

export async function mockSignOut() {
  await waitForMockResponse();
}
