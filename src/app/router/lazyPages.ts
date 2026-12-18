import { lazy } from 'react';

export const HomePage = lazy(() => import('@/features/music/pages/HomePage'));
export const SearchPage = lazy(() => import('@/features/search/pages/SearchPage'));
export const AlbumDetailPage = lazy(() => import('@/features/music/pages/AlbumDetailPage'));
export const ArtistDetailPage = lazy(() => import('@/features/music/pages/ArtistDetailPage'));
export const LibraryPage = lazy(() => import('@/features/music/pages/LibraryPage'));
export const PlaylistDetailPage = lazy(
  () => import('@/features/playlists/pages/PlaylistDetailPage'),
);
export const LikedSongsPage = lazy(() => import('@/features/favorites/pages/LikedSongsPage'));
export const ProfilePage = lazy(() => import('@/features/profile/pages/ProfilePage'));
export const SettingsPage = lazy(() => import('@/features/profile/pages/SettingsPage'));
export const LoginPage = lazy(() => import('@/features/auth/pages/LoginPage'));
export const RegisterPage = lazy(() => import('@/features/auth/pages/RegisterPage'));
export const ForgotPasswordPage = lazy(() => import('@/features/auth/pages/ForgotPasswordPage'));
export const ResetPasswordPage = lazy(() => import('@/features/auth/pages/ResetPasswordPage'));
