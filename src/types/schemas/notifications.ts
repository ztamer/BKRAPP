import {
  NotificationStatus,
  NotificationType,
} from '@/components/organism/NotificationCard/NotificationCard';

export type NotificationResponse = {
  id: number;
  titleAr: string;
  titleEn: string;
  contentAr: string;
  contentEn: string;
  createdDate: number;
  lastModifiedDate: number;
  notificationStatus: NotificationStatus;
  notificationType: NotificationType;
};
