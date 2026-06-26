import { bootstrapApplication } from '@angular/platform-browser';

import { appConfig } from '@module/infrastructure/ui/app/app.config';
import { App } from '@module/infrastructure/ui/app/app';

bootstrapApplication(App, appConfig).catch((err) => console.error(err));
