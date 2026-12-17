import { createBrowserRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';

import { appRoutes } from './routes';

const router = createBrowserRouter(appRoutes);

function AppRouter() {
  return <RouterProvider router={router} />;
}

export default AppRouter;
