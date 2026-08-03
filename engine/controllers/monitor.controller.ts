import { Request, Response } from 'express';
import { userInfo } from 'os';

export class MonitorController {
  public static create() {
    return {
      ping: (_req: Request, res: Response) => {
        res.status(200).json({
          ok: true,
          message: 'pong',
          timestamp: new Date().toISOString()
        });
      },
      currentUser: (_req: Request, res: Response) => {
        function toTitleCase(value: string): string {
          return value
            .split(' ')
            .filter(Boolean)
            .map((part) => part[0].toUpperCase() + part.slice(1).toLowerCase())
            .join(' ');
        }

        function normalizeName(value: string): string {
          return value.replace(/[._-]+/g, ' ').replace(/\s+/g, ' ').trim();
        }

        function toInitials(value: string): string {
          const tokens = value.split(' ').filter(Boolean);
          if (tokens.length === 0) {
            return 'SU';
          }

          if (tokens.length === 1) {
            return tokens[0].slice(0, 2).toUpperCase();
          }

          return `${tokens[0][0] || ''}${tokens[tokens.length - 1][0] || ''}`.toUpperCase();
        }

        function extractDomainName(value: string): string {
          const trimmedValue = value.trim();
          if (!trimmedValue) {
            return '';
          }

          if (trimmedValue.includes('\\')) {
            return trimmedValue.split('\\')[0]?.trim() || '';
          }

          if (trimmedValue.includes('@')) {
            return trimmedValue.split('@')[1]?.trim() || '';
          }

          return trimmedValue;
        }

        let userName = process.env.USERNAME || process.env.USER || '';
        let fullName = process.env.FULLNAME || process.env.USER_FULL_NAME || process.env.NAME || '';
        let domainName =
          process.env.USERDNSDOMAIN ||
          process.env.USERDOMAIN ||
          process.env.DOMAIN ||
          process.env.LOGONSERVER ||
          '';

        if (!userName) {
          try {
            userName = userInfo().username || '';
          } catch {
            userName = '';
          }
        }

        if (!fullName) {
          fullName = userName;
        }

        if (!domainName) {
          domainName = extractDomainName(userName);
        }

        domainName = domainName.replace(/^\\+/, '').trim();

        const normalizedFullName = toTitleCase(normalizeName(fullName || 'System User'));
        const initials = toInitials(normalizedFullName);

        res.status(200).json({
          ok: true,
          userName: userName || 'system-user',
          fullName: normalizedFullName,
          initials,
          domainName: domainName || 'local'
        });
      }
    };
  }
}
