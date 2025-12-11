import type { NotificationType } from "../shared/ui";

export interface NotificationState {
  message: string;
  type: NotificationType;
}