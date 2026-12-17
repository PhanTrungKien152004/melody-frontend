import type { PropsWithChildren } from 'react';

import QueryProvider from './QueryProvider';

function AppProviders({ children }: PropsWithChildren) {
  return <QueryProvider>{children}</QueryProvider>;
}

export default AppProviders;
