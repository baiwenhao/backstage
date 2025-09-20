import {
  createPlugin,
  createRoutableExtension,
} from '@backstage/core-plugin-api';

import { rootRouteRef } from './routes';

export const welcomePluginPlugin = createPlugin({
  id: 'welcome-plugin',
  routes: {
    root: rootRouteRef,
  },
});

export const WelcomePluginPage = welcomePluginPlugin.provide(
  createRoutableExtension({
    name: 'WelcomePluginPage',
    component: () =>
      import('./components/ExampleComponent').then(m => m.ExampleComponent),
    mountPoint: rootRouteRef,
  }),
);
