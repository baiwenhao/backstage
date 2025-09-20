import { createDevApp } from '@backstage/dev-utils';
import { welcomePluginPlugin, WelcomePluginPage } from '../src/plugin';

createDevApp()
  .registerPlugin(welcomePluginPlugin)
  .addPage({
    element: <WelcomePluginPage />,
    title: 'WelCome',
    path: '/welcome-plugin',
  })
  .render();
