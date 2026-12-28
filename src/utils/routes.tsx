import type { RouteObject } from 'react-router-dom';
import PageFallback from '../components/PageFallback';

export const ROUTES: RouteObject[] = [
  {
    path: '/',
    HydrateFallback: PageFallback,
    lazy: async () => ({
      Component: (await import('../pages/LandingPage')).default,
    }),
  },
  {
    path: '/admin/login',
    HydrateFallback: PageFallback,
    lazy: async () => ({
      Component: (await import('../pages/AdminLoginPage')).default,
    }),
  },
  {
    path: '/admin',
    HydrateFallback: PageFallback,
    lazy: async () => ({
      Component: (await import('../components/Layout')).default,
    }),
    children: [
      {
        index: true,
        lazy: async () => ({
          Component: (await import('../pages/AdminReviewsPage')).default,
        }),
      },
      // Coaches
      {
        path: 'couches',
        lazy: async () => ({
          Component: (await import('../pages/couches/ListCouches')).default,
        }),
      },
      {
        path: 'couches/new',
        lazy: async () => ({
          Component: (await import('../pages/couches/FormCouch')).default,
        }),
      },
      {
        path: 'couches/:id',
        lazy: async () => ({
          Component: (await import('../pages/couches/ViewCouch')).default,
        }),
      },
      {
        path: 'couches/:id/edit',
        lazy: async () => ({
          Component: (await import('../pages/couches/FormCouch')).default,
        }),
      },
      // Clients
      {
        path: 'clients',
        lazy: async () => ({
          Component: (await import('../pages/clients/ListClients')).default,
        }),
      },
      {
        path: 'clients/new',
        lazy: async () => ({
          Component: (await import('../pages/clients/FormClient')).default,
        }),
      },
      {
        path: 'clients/:id',
        lazy: async () => ({
          Component: (await import('../pages/clients/ViewClient')).default,
        }),
      },
      {
        path: 'clients/:id/edit',
        lazy: async () => ({
          Component: (await import('../pages/clients/FormClient')).default,
        }),
      },
      // Exercises
      {
        path: 'exercises',
        lazy: async () => ({
          Component: (await import('../pages/exercises/ListExercises')).default,
        }),
      },
      // Subscriptions
      {
        path: 'subscriptions',
        lazy: async () => ({
          Component: (await import('../pages/subscriptions/ListSubscriptions')).default,
        }),
      },
      // Tools
      {
        path: 'tools',
        lazy: async () => ({
          Component: (await import('../pages/tools/ToolsPage')).default,
        }),
      },
      // Settings
      {
        path: 'settings',
        lazy: async () => ({
          Component: (await import('../pages/settings/SettingsPage')).default,
        }),
      },
    ],
  },
  {
    path: '*',
    lazy: async () => ({
      Component: (await import('../pages/NotFoundPage')).default,
    }),
  },
];
