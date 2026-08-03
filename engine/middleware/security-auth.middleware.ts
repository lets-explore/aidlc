import { Request, RequestHandler, Response } from 'express';
import { promises as fsPromises } from 'fs';
import { SecurityController } from '../controllers/security.controller';

type SecurityRole = 'Product Engineer' | 'Product Admin';

type SecurityState = {
  authenticatedUsers?: unknown;
  roleAssignments?: unknown;
};

type RoleAssignment = {
  userId: string;
  role: SecurityRole;
};

type SecurityProfile = {
  authenticatedUsers: string[];
  roleAssignments: Map<string, SecurityRole>;
};

const PUBLIC_API_PATH_PREFIXES = ['/ping', '/current-user', '/spadd/onboard/graphify/graph.html'];
const VALID_ROLES: SecurityRole[] = ['Product Engineer', 'Product Admin'];

function getNormalizedUserId(req: Request): string {
  const userId =
    req.header('x-user-id') ||
    req.header('x-user-kid') ||
    req.header('x-auth-user') ||
    '';

  return userId.trim().toLowerCase();
}

async function getSecurityProfile(): Promise<SecurityProfile> {
  const filePath = SecurityController.getConfigFilePath();

  try {
    const rawState = await fsPromises.readFile(filePath, 'utf8');
    const parsedState = JSON.parse(rawState) as SecurityState;
    const users = Array.isArray(parsedState.authenticatedUsers)
      ? parsedState.authenticatedUsers
      : [];

    const normalizedUsers = users
      .filter((value): value is string => typeof value === 'string')
      .map((value) => value.trim().toLowerCase())
      .filter(Boolean);

    const roleAssignments = Array.isArray(parsedState.roleAssignments)
      ? parsedState.roleAssignments
      : [];

    const roleMap = new Map<string, SecurityRole>();

    roleAssignments
      .filter((value): value is RoleAssignment => {
        if (!value || typeof value !== 'object') {
          return false;
        }

        const candidate = value as Partial<RoleAssignment>;
        return (
          typeof candidate.userId === 'string' &&
          VALID_ROLES.includes(candidate.role as SecurityRole)
        );
      })
      .forEach((assignment) => {
        const userId = assignment.userId.trim().toLowerCase();
        if (userId) {
          roleMap.set(userId, assignment.role);
        }
      });

    return {
      authenticatedUsers: normalizedUsers,
      roleAssignments: roleMap
    };
  } catch (error: any) {
    if (error?.code === 'ENOENT') {
      return {
        authenticatedUsers: [],
        roleAssignments: new Map<string, SecurityRole>()
      };
    }

    throw error;
  }
}

function isPublicApiPath(path: string): boolean {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return PUBLIC_API_PATH_PREFIXES.some((prefix) =>
    normalizedPath === prefix || normalizedPath.startsWith(`${prefix}/`)
  );
}

function authFailed(res: Response, statusCode: number, error: string): void {
  res.status(statusCode).json({
    ok: false,
    error
  });
}

const attachRequestUserMiddleware: RequestHandler = (req, res, next) => {
  res.locals.authUserId = getNormalizedUserId(req);
  next();
};

const enforceAuthenticatedUserMiddleware: RequestHandler = async (req, res, next) => {
  if (req.method === 'OPTIONS' || isPublicApiPath(req.path)) {
    next();
    return;
  }

  try {
    const securityProfile = await getSecurityProfile();

    if (securityProfile.authenticatedUsers.length === 0) {
      // Open mode until users are explicitly configured.
      next();
      return;
    }

    const requestUserId = String(res.locals.authUserId || '').trim().toLowerCase();

    if (!requestUserId) {
      authFailed(res, 401, 'Missing user identity. Send x-user-id header.');
      return;
    }

    if (!securityProfile.authenticatedUsers.includes(requestUserId)) {
      authFailed(res, 403, 'User is not authorized for this engine.');
      return;
    }

    const requiredRoles = Array.isArray(res.locals.requiredRoles)
      ? (res.locals.requiredRoles as SecurityRole[])
      : [];

    if (requiredRoles.length > 0) {
      const assignedRole = securityProfile.roleAssignments.get(requestUserId);

      if (!assignedRole) {
        authFailed(res, 403, 'User has no assigned role.');
        return;
      }

      if (!requiredRoles.includes(assignedRole)) {
        authFailed(res, 403, `User role '${assignedRole}' is not permitted for this API.`);
        return;
      }
    }

    next();
  } catch (error: any) {
    authFailed(res, 500, error?.message || 'Failed to validate authenticated user.');
  }
};

export function allowRoles(...roles: SecurityRole[]): RequestHandler {
  return (_req, res, next) => {
    res.locals.requiredRoles = roles;
    next();
  };
}

export function buildSecurityAuthPipeline(): RequestHandler[] {
  return [attachRequestUserMiddleware, enforceAuthenticatedUserMiddleware];
}
