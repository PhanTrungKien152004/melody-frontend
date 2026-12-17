import { Home, Library, Search, type LucideIcon } from 'lucide-react';

import { routePaths } from '@/lib/routes';

export type PrimaryNavigationKey = 'home' | 'search' | 'library';

export interface PrimaryNavigationItem {
  readonly key: PrimaryNavigationKey;
  readonly label: string;
  readonly to: string;
  readonly icon: LucideIcon;
}

export const primaryNavigation = [
  { key: 'home', label: 'Home', to: routePaths.home, icon: Home },
  { key: 'search', label: 'Search', to: routePaths.search, icon: Search },
  { key: 'library', label: 'Library', to: routePaths.library, icon: Library },
] as const satisfies readonly PrimaryNavigationItem[];

export function isLibraryPath(pathname: string) {
  return (
    pathname === routePaths.library ||
    pathname === routePaths.liked ||
    pathname.startsWith('/playlists/')
  );
}

export function isPrimaryNavigationActive(key: PrimaryNavigationKey, pathname: string) {
  if (key === 'home') {
    return pathname === routePaths.home;
  }

  if (key === 'search') {
    return pathname === routePaths.search;
  }

  return isLibraryPath(pathname);
}
