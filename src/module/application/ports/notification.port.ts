import { InjectionToken } from '@angular/core';

export interface NotificationPort {
  notify(message: string): Promise<void>;
}

export const NOTIFICATION_PORT = new InjectionToken<NotificationPort>('USERS_NOTIFICATION_PORT');
