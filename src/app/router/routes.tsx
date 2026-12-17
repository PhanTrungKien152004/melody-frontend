import type { RouteObject } from 'react-router';

import NotFoundPage from '@/components/shared/NotFoundPage';
import RouteErrorPage from '@/components/shared/RouteErrorPage';
import AuthLayout from '@/layouts/AuthLayout';
import MainLayout from '@/layouts/MainLayout';
import { routePaths } from '@/lib/routes';

import {
  AlbumDetailPage,
  ArtistDetailPage,
  HomePage,
  LibraryPage,
  LikedSongsPage,
  LoginPage,
  PlaylistDetailPage,
  ProfilePage,
  RegisterPage,
  SearchPage,
} from './lazyPages';

export const appRoutes: RouteObject[] = [
  {
    path: routePaths.home,
    element: <MainLayout />,
    errorElement: <RouteErrorPage />,
    children: [
      {
        errorElement: <RouteErrorPage />,
        children: [
          { index: true, element: <HomePage /> },
          { path: routePaths.search, element: <SearchPage /> },
          { path: routePaths.albumDetail, element: <AlbumDetailPage /> },
          { path: routePaths.artistDetail, element: <ArtistDetailPage /> },
          { path: routePaths.library, element: <LibraryPage /> },
          { path: routePaths.playlistDetail, element: <PlaylistDetailPage /> },
          { path: routePaths.liked, element: <LikedSongsPage /> },
          { path: routePaths.profile, element: <ProfilePage /> },
          { path: '*', element: <NotFoundPage /> },
        ],
      },
    ],
  },
  {
    element: <AuthLayout />,
    errorElement: <RouteErrorPage />,
    children: [
      {
        errorElement: <RouteErrorPage />,
        children: [
          { path: routePaths.login, element: <LoginPage /> },
          { path: routePaths.register, element: <RegisterPage /> },
        ],
      },
    ],
  },
];
