import { Request, Response } from 'express';
import os from 'os';
import path from 'path';
import { promises as fsPromises } from 'fs';

type ThemeMode = 'dark' | 'light';

type SettingsState = {
  baseUrl: string;
  themeMode: ThemeMode;
  reindexRequestedAt?: string;
  lastUpdated: string;
};

const VALID_THEME_MODES: ThemeMode[] = ['dark', 'light'];

export class SettingsController {
  private static getSettingsConfigPath(): string {
    return path.join(os.homedir(), '.spadd', '.configs', 'settings-config.json');
  }

  private static createDefaultState(): SettingsState {
    return {
      baseUrl: 'http://localhost:3000',
      themeMode: 'dark',
      lastUpdated: new Date().toISOString()
    };
  }

  private static sanitizeState(raw: unknown): SettingsState {
    const fallback = SettingsController.createDefaultState();

    if (!raw || typeof raw !== 'object') {
      return fallback;
    }

    const candidate = raw as Partial<SettingsState>;
    const baseUrl = typeof candidate.baseUrl === 'string' && candidate.baseUrl.trim().length > 0
      ? candidate.baseUrl.trim()
      : fallback.baseUrl;

    const themeMode = VALID_THEME_MODES.includes(candidate.themeMode as ThemeMode)
      ? (candidate.themeMode as ThemeMode)
      : fallback.themeMode;

    const reindexRequestedAt = typeof candidate.reindexRequestedAt === 'string' && candidate.reindexRequestedAt.trim().length > 0
      ? candidate.reindexRequestedAt
      : undefined;

    const lastUpdated = typeof candidate.lastUpdated === 'string' && candidate.lastUpdated.trim().length > 0
      ? candidate.lastUpdated
      : fallback.lastUpdated;

    return {
      baseUrl,
      themeMode,
      reindexRequestedAt,
      lastUpdated
    };
  }

  private static async readState(): Promise<SettingsState> {
    const filePath = SettingsController.getSettingsConfigPath();

    try {
      const raw = await fsPromises.readFile(filePath, 'utf8');
      return SettingsController.sanitizeState(JSON.parse(raw) as unknown);
    } catch (error: any) {
      if (error?.code === 'ENOENT') {
        return SettingsController.createDefaultState();
      }

      throw error;
    }
  }

  private static async writeState(nextState: SettingsState): Promise<SettingsState> {
    const filePath = SettingsController.getSettingsConfigPath();
    const persistedState: SettingsState = {
      ...nextState,
      lastUpdated: new Date().toISOString()
    };

    await fsPromises.mkdir(path.dirname(filePath), { recursive: true });
    await fsPromises.writeFile(filePath, `${JSON.stringify(persistedState, null, 2)}\n`, 'utf8');

    return persistedState;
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
    action: (state: SettingsState) => Promise<void>
  ): Promise<void> {
    try {
      const state = await SettingsController.readState();
      await action(state);
    } catch (error: any) {
      SettingsController.jsonError(
        res,
        500,
        'Failed to process settings configuration.',
        error?.message || String(error)
      );
    }
  }

  public static create() {
    return {
      getSettings: async (_req: Request, res: Response): Promise<void> => {
        await SettingsController.withState(res, async (state) => {
          res.status(200).json({
            ok: true,
            settings: state
          });
        });
      },

      upsertSettings: async (req: Request, res: Response): Promise<void> => {
        const payload = req.body as {
          baseUrl?: string;
          themeMode?: ThemeMode;
        };

        const nextBaseUrl = String(payload.baseUrl ?? '').trim();
        const nextThemeMode = payload.themeMode;

        if (!nextBaseUrl) {
          SettingsController.jsonError(res, 400, 'baseUrl is required.');
          return;
        }

        if (!VALID_THEME_MODES.includes(nextThemeMode as ThemeMode)) {
          SettingsController.jsonError(res, 400, 'themeMode must be dark or light.');
          return;
        }

        await SettingsController.withState(res, async (state) => {
          const savedState = await SettingsController.writeState({
            ...state,
            baseUrl: nextBaseUrl,
            themeMode: nextThemeMode as ThemeMode
          });

          res.status(200).json({
            ok: true,
            settings: savedState
          });
        });
      },

      getConfigFile: (_req: Request, res: Response): void => {
        res.status(200).json({
          ok: true,
          path: SettingsController.getSettingsConfigPath()
        });
      }
    };
  }
}
