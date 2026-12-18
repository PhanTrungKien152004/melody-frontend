import { lazy, Suspense } from 'react';
import type { RouteObject } from 'react-router';

import NotFoundPage from '@/components/shared/NotFoundPage';
import PageLoader from '@/components/shared/PageLoader';
import RouteErrorPage from '@/components/shared/RouteErrorPage';
import AuthLayout from '@/layouts/AuthLayout';
import MainLayout from '@/layouts/MainLayout';
import { routePaths } from '@/lib/routes';

import {
  AlbumDetailPage,
  ArtistDetailPage,
  ForgotPasswordPage,
  HomePage,
  LibraryPage,
  LikedSongsPage,
  LoginPage,
  PlaylistDetailPage,
  ProfilePage,
  RegisterPage,
  ResetPasswordPage,
  SearchPage,
  SettingsPage,
} from './lazyPages';

const UiPreviewPage = import.meta.env.DEV
  ? lazy(() => import('@/features/ui-preview/pages/UiPreviewPage'))
  : null;

const developmentRoutes: RouteObject[] =
  import.meta.env.DEV && UiPreviewPage
    ? [
        {
          path: '/__ui-preview',
          element: (
            <Suspense fallback={<PageLoader />}>
              <UiPreviewPage />
            </Suspense>
          ),
          errorElement: <RouteErrorPage />,
        },
      ]
    : [];

export const appRoutes: RouteObject[] = [
  ...developmentRoutes,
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
          { path: routePaths.settings, element: <SettingsPage /> },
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
          { path: routePaths.forgotPassword, element: <ForgotPasswordPage /> },
          { path: routePaths.resetPassword, element: <ResetPasswordPage /> },
        ],
      },
    ],
  },
];
