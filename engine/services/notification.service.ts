import fs from 'fs';
import os from 'os';
import path from 'path';

export type NotificationRecord = {
  message: string;
  captured_on: string;
};

export type ClosedNotificationRecord = NotificationRecord & {
  closed_on: string;
  closed_by: string;
};

type NotificationFile = {
  version: 1;
  notifications: NotificationRecord[];
};

type ClosedNotificationFile = {
  version: 1;
  notifications: ClosedNotificationRecord[];
};

export class NotificationService {
  private static readonly notificationsDirectory = path.join(os.homedir(), '.spadd', '.notifications');
  private static readonly openNotificationsPath = path.join(NotificationService.notificationsDirectory, 'open-notifications.json');
  private static readonly closedNotificationsPath = path.join(NotificationService.notificationsDirectory, 'closed-notifications.json');

  public static addNotification(message: string): void {
    try {
      const notificationFile = NotificationService.readFile<NotificationFile>(NotificationService.openNotificationsPath);
      const alreadyExists = notificationFile.notifications.some(
        (notification) => notification.message === message
      );

      if (alreadyExists) {
        return;
      }

      notificationFile.notifications.push({
        message,
        captured_on: new Date().toISOString()
      });

      NotificationService.writeFile(NotificationService.openNotificationsPath, notificationFile);
    } catch (error) {
      console.error('Unable to persist notification.', error);
    }
  }

  public static getOpenNotifications(): NotificationRecord[] {
    return NotificationService.readFile<NotificationFile>(NotificationService.openNotificationsPath).notifications;
  }

  public static closeNotification(capturedOn: string, closedBy: string): NotificationRecord[] {
    try {
      const openFile = NotificationService.readFile<NotificationFile>(NotificationService.openNotificationsPath);
      const notificationIndex = openFile.notifications.findIndex(
        (notification) => notification.captured_on === capturedOn
      );

      if (notificationIndex === -1) {
        return openFile.notifications;
      }

      const [closedNotification] = openFile.notifications.splice(notificationIndex, 1);
      NotificationService.writeFile(NotificationService.openNotificationsPath, openFile);
      NotificationService.appendClosedNotifications([
        { ...closedNotification, closed_on: new Date().toISOString(), closed_by: closedBy }
      ]);

      return openFile.notifications;
    } catch (error) {
      console.error('Unable to close notification.', error);
      return NotificationService.getOpenNotifications();
    }
  }

  public static closeAllNotifications(closedBy: string): NotificationRecord[] {
    try {
      const openFile = NotificationService.readFile<NotificationFile>(NotificationService.openNotificationsPath);
      if (openFile.notifications.length === 0) {
        return openFile.notifications;
      }

      const closedOn = new Date().toISOString();
      const closedNotifications = openFile.notifications.map((notification) => ({
        ...notification,
        closed_on: closedOn,
        closed_by: closedBy
      }));

      NotificationService.writeFile(NotificationService.openNotificationsPath, { version: 1, notifications: [] });
      NotificationService.appendClosedNotifications(closedNotifications);

      return [];
    } catch (error) {
      console.error('Unable to close notifications.', error);
      return NotificationService.getOpenNotifications();
    }
  }

  private static appendClosedNotifications(notifications: ClosedNotificationRecord[]): void {
    const closedFile = NotificationService.readFile<ClosedNotificationFile>(NotificationService.closedNotificationsPath);
    closedFile.notifications.push(...notifications);
    NotificationService.writeFile(NotificationService.closedNotificationsPath, closedFile);
  }

  private static readFile<T extends NotificationFile | ClosedNotificationFile>(filePath: string): T {
    try {
      const raw = fs.readFileSync(filePath, 'utf8');
      const parsed = JSON.parse(raw) as Partial<T>;
      if (parsed.version === 1 && Array.isArray(parsed.notifications)) {
        return { version: 1, notifications: parsed.notifications } as T;
      }
    } catch {
      // Initialize on first use or after an unreadable file.
    }

    return { version: 1, notifications: [] } as unknown as T;
  }

  private static writeFile(filePath: string, file: NotificationFile | ClosedNotificationFile): void {
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    fs.writeFileSync(filePath, `${JSON.stringify(file, null, 2)}\n`, 'utf8');
  }
}

