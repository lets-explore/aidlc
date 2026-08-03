import { Request, Response } from 'express';
import os from 'os';
import path from 'path';
import fs from 'fs';
import { promises as fsPromises } from 'fs';

type SecurityRole = 'Product Engineer' | 'Product Admin';

interface RoleAssignment {
  userId: string;
  role: SecurityRole;
}

interface SecurityState {
  domain: string;
  authenticatedUsers: string[];
  roleAssignments: RoleAssignment[];
  lastUpdated: string;
}

const VALID_ROLES: SecurityRole[] = ['Product Engineer', 'Product Admin'];

export class SecurityController {
  private static getSecurityConfigPath(): string {
    return path.join(os.homedir(), '.spadd', '.configs', 'security-config.json');
  }

  public static getConfigFilePath(): string {
    return SecurityController.getSecurityConfigPath();
  }

  private static detectDefaultDomain(): string {
    const rawDomain =
      process.env.USERDNSDOMAIN ||
      process.env.USERDOMAIN ||
      process.env.DOMAIN ||
      '';

    return String(rawDomain).trim().replace(/^\\+/, '');
  }

  private static createDefaultState(): SecurityState {
    return {
      domain: SecurityController.detectDefaultDomain(),
      authenticatedUsers: [],
      roleAssignments: [],
      lastUpdated: new Date().toISOString()
    };
  }

  private static sanitizeState(raw: unknown): SecurityState {
    const fallback = SecurityController.createDefaultState();

    if (!raw || typeof raw !== 'object') {
      return fallback;
    }

    const candidate = raw as Partial<SecurityState>;

    const users = Array.isArray(candidate.authenticatedUsers)
      ? candidate.authenticatedUsers
          .filter((value): value is string => typeof value === 'string')
          .map((value) => value.trim())
          .filter(Boolean)
      : [];

    const uniqueUsers = [...new Set(users)];

    const assignments = Array.isArray(candidate.roleAssignments)
      ? candidate.roleAssignments
          .filter((value): value is RoleAssignment => {
            if (!value || typeof value !== 'object') {
              return false;
            }

            const maybeValue = value as Partial<RoleAssignment>;
            return (
              typeof maybeValue.userId === 'string' &&
              VALID_ROLES.includes(maybeValue.role as SecurityRole)
            );
          })
          .map((assignment) => ({
            userId: assignment.userId.trim(),
            role: assignment.role
          }))
          .filter((assignment) => assignment.userId.length > 0)
      : [];

    const assignmentMap = new Map<string, SecurityRole>();
    for (const assignment of assignments) {
      assignmentMap.set(assignment.userId, assignment.role);
    }

    const filteredAssignments = [...assignmentMap.entries()]
      .filter(([userId]) => uniqueUsers.includes(userId))
      .map(([userId, role]) => ({ userId, role }));

    return {
      domain: typeof candidate.domain === 'string' ? candidate.domain.trim() : fallback.domain,
      authenticatedUsers: uniqueUsers,
      roleAssignments: filteredAssignments,
      lastUpdated:
        typeof candidate.lastUpdated === 'string' && candidate.lastUpdated.trim().length > 0
          ? candidate.lastUpdated
          : fallback.lastUpdated
    };
  }

  private static async readState(): Promise<SecurityState> {
    const filePath = SecurityController.getSecurityConfigPath();

    try {
      const fileContents = await fsPromises.readFile(filePath, 'utf8');
      const parsed = JSON.parse(fileContents) as unknown;
      return SecurityController.sanitizeState(parsed);
    } catch (error: any) {
      if (error?.code === 'ENOENT') {
        return SecurityController.createDefaultState();
      }

      throw error;
    }
  }

  private static async writeState(state: SecurityState): Promise<SecurityState> {
    const filePath = SecurityController.getSecurityConfigPath();
    const nextState: SecurityState = {
      ...state,
      lastUpdated: new Date().toISOString()
    };

    await fsPromises.mkdir(path.dirname(filePath), { recursive: true });
    await fsPromises.writeFile(filePath, `${JSON.stringify(nextState, null, 2)}\n`, 'utf8');

    return nextState;
  }

  private static jsonError(res: Response, statusCode: number, error: string, details?: string): void {
    res.status(statusCode).json({
      ok: false,
      error,
      ...(details ? { details } : {})
    });
  }

  private static async withState(
    res: Response,
    action: (state: SecurityState) => Promise<void>
  ): Promise<void> {
    try {
      const state = await SecurityController.readState();
      await action(state);
    } catch (error: any) {
      SecurityController.jsonError(
        res,
        500,
        'Failed to process security configuration.',
        error?.message || String(error)
      );
    }
  }

  public static create() {
    return {
      getSecurityState: async (_req: Request, res: Response): Promise<void> => {
        await SecurityController.withState(res, async (state) => {
          res.status(200).json({
            ok: true,
            security: state
          });
        });
      },

      getDomain: async (_req: Request, res: Response): Promise<void> => {
        await SecurityController.withState(res, async (state) => {
          res.status(200).json({
            ok: true,
            domain: state.domain
          });
        });
      },

      upsertDomain: async (req: Request, res: Response): Promise<void> => {
        const domain = String((req.body as { domain?: string }).domain ?? '').trim();

        if (!domain) {
          SecurityController.jsonError(res, 400, 'domain is required.');
          return;
        }

        await SecurityController.withState(res, async (state) => {
          const nextState: SecurityState = {
            ...state,
            domain
          };

          const savedState = await SecurityController.writeState(nextState);

          res.status(200).json({
            ok: true,
            domain: savedState.domain,
            updatedAt: savedState.lastUpdated
          });
        });
      },

      listUsers: async (_req: Request, res: Response): Promise<void> => {
        await SecurityController.withState(res, async (state) => {
          res.status(200).json({
            ok: true,
            users: state.authenticatedUsers
          });
        });
      },

      addUser: async (req: Request, res: Response): Promise<void> => {
        const userId = String((req.body as { userId?: string }).userId ?? '').trim();

        if (!userId) {
          SecurityController.jsonError(res, 400, 'userId is required.');
          return;
        }

        await SecurityController.withState(res, async (state) => {
          if (state.authenticatedUsers.includes(userId)) {
            SecurityController.jsonError(res, 409, 'User already exists.');
            return;
          }

          const nextState: SecurityState = {
            ...state,
            authenticatedUsers: [...state.authenticatedUsers, userId]
          };

          const savedState = await SecurityController.writeState(nextState);

          res.status(201).json({
            ok: true,
            userId,
            users: savedState.authenticatedUsers,
            updatedAt: savedState.lastUpdated
          });
        });
      },

      removeUser: async (req: Request, res: Response): Promise<void> => {
        const userId = String(req.params.userId ?? '').trim();

        if (!userId) {
          SecurityController.jsonError(res, 400, 'userId parameter is required.');
          return;
        }

        await SecurityController.withState(res, async (state) => {
          if (!state.authenticatedUsers.includes(userId)) {
            SecurityController.jsonError(res, 404, 'User not found.');
            return;
          }

          const nextState: SecurityState = {
            ...state,
            authenticatedUsers: state.authenticatedUsers.filter((value) => value !== userId),
            roleAssignments: state.roleAssignments.filter((assignment) => assignment.userId !== userId)
          };

          const savedState = await SecurityController.writeState(nextState);

          res.status(200).json({
            ok: true,
            userId,
            users: savedState.authenticatedUsers,
            roleAssignments: savedState.roleAssignments,
            updatedAt: savedState.lastUpdated
          });
        });
      },

      listRoles: async (req: Request, res: Response): Promise<void> => {
        const search = String(req.query.search ?? '').toLowerCase().trim();

        await SecurityController.withState(res, async (state) => {
          const roleAssignments = !search
            ? state.roleAssignments
            : state.roleAssignments.filter((assignment) =>
                assignment.userId.toLowerCase().includes(search)
              );

          res.status(200).json({
            ok: true,
            roleAssignments
          });
        });
      },

      upsertRoleAssignment: async (req: Request, res: Response): Promise<void> => {
        const payload = req.body as { userId?: string; role?: string };
        const userId = String(payload.userId ?? '').trim();
        const role = String(payload.role ?? '').trim() as SecurityRole;

        if (!userId) {
          SecurityController.jsonError(res, 400, 'userId is required.');
          return;
        }

        if (!VALID_ROLES.includes(role)) {
          SecurityController.jsonError(res, 400, 'role must be Product Engineer or Product Admin.');
          return;
        }

        await SecurityController.withState(res, async (state) => {
          if (!state.authenticatedUsers.includes(userId)) {
            SecurityController.jsonError(
              res,
              400,
              'User is not authenticated. Add user to Authentication first.'
            );
            return;
          }

          const existingAssignment = state.roleAssignments.find((assignment) => assignment.userId === userId);

          const nextAssignments = existingAssignment
            ? state.roleAssignments.map((assignment) =>
                assignment.userId === userId ? { ...assignment, role } : assignment
              )
            : [...state.roleAssignments, { userId, role }];

          const nextState: SecurityState = {
            ...state,
            roleAssignments: nextAssignments
          };

          const savedState = await SecurityController.writeState(nextState);

          res.status(existingAssignment ? 200 : 201).json({
            ok: true,
            assignment: { userId, role },
            roleAssignments: savedState.roleAssignments,
            updatedAt: savedState.lastUpdated
          });
        });
      },

      removeRoleAssignment: async (req: Request, res: Response): Promise<void> => {
        const userId = String(req.params.userId ?? '').trim();

        if (!userId) {
          SecurityController.jsonError(res, 400, 'userId parameter is required.');
          return;
        }

        await SecurityController.withState(res, async (state) => {
          const exists = state.roleAssignments.some((assignment) => assignment.userId === userId);

          if (!exists) {
            SecurityController.jsonError(res, 404, 'Role assignment not found.');
            return;
          }

          const nextState: SecurityState = {
            ...state,
            roleAssignments: state.roleAssignments.filter((assignment) => assignment.userId !== userId)
          };

          const savedState = await SecurityController.writeState(nextState);

          res.status(200).json({
            ok: true,
            userId,
            roleAssignments: savedState.roleAssignments,
            updatedAt: savedState.lastUpdated
          });
        });
      },

      getConfigFile: (_req: Request, res: Response): void => {
        const filePath = SecurityController.getConfigFilePath();
        res.status(200).json({
          ok: true,
          path: filePath,
          exists: fs.existsSync(filePath)
        });
      }
    };
  }
}
