import { BootstrapContext, bootstrapApplication } from '@angular/platform-browser';

import { App } from '@module/infrastructure/ui/app/app';
import { config } from '@module/infrastructure/ui/app/app.config.server';

const bootstrap = (context: BootstrapContext) =>
  bootstrapApplication(App, config, context);

export default bootstrap;

