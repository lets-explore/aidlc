import { Request, Response } from 'express';
import { SpaddStep } from '../types';
import { RepoPlatformService } from '../services/repo-platform.service';

export class RepoController {
  public static create(service: RepoPlatformService) {
    return {
      register: async (req: Request, res: Response): Promise<void> => {
        const { url, branch } = req.body as { url?: string; branch?: string };
        if (!url || typeof url !== 'string') {
          res.status(400).json({ ok: false, error: 'Repository url is required.' });
          return;
        }

        try {
          const repo = await service.registerRepo(url, branch);
          res.status(201).json({ ok: true, repo });
        } catch (error: any) {
          res.status(500).json({ ok: false, error: error?.message || String(error) });
        }
      },

      list: (_req: Request, res: Response): void => {
        res.status(200).json({ ok: true, repos: service.listRepos() });
      },

      get: (req: Request, res: Response): void => {
        const repo = service.getRepo(req.params.repoId);
        if (!repo) {
          res.status(404).json({ ok: false, error: 'Repository not found.' });
          return;
        }
        res.status(200).json({ ok: true, repo });
      },

      clone: async (req: Request, res: Response): Promise<void> => {
        try {
          const job = await service.queueClone(req.params.repoId);
          res.status(202).json({ ok: true, job });
        } catch (error: any) {
          res.status(404).json({ ok: false, error: error?.message || String(error) });
        }
      },

      pull: async (req: Request, res: Response): Promise<void> => {
        try {
          const job = await service.queuePull(req.params.repoId);
          res.status(202).json({ ok: true, job });
        } catch (error: any) {
          res.status(404).json({ ok: false, error: error?.message || String(error) });
        }
      },

      initSpeckit: async (req: Request, res: Response): Promise<void> => {
        try {
          const job = await service.queueSpeckitInit(req.params.repoId);
          res.status(202).json({ ok: true, job });
        } catch (error: any) {
          res.status(404).json({ ok: false, error: error?.message || String(error) });
        }
      },

      runSpaddStep: async (req: Request, res: Response): Promise<void> => {
        const { step } = req.params as { step: SpaddStep };
        const { feature } = req.body as { feature?: string };
        const allowed: SpaddStep[] = ['specify', 'plan', 'task', 'implement'];

        if (!allowed.includes(step)) {
          res.status(400).json({ ok: false, error: 'Invalid step. Use specify|plan|task|implement.' });
          return;
        }

        if (!feature || typeof feature !== 'string') {
          res.status(400).json({ ok: false, error: 'Feature is required.' });
          return;
        }

        try {
          const job = await service.queueSpaddStep(req.params.repoId, step, feature);
          res.status(202).json({ ok: true, job });
        } catch (error: any) {
          res.status(404).json({ ok: false, error: error?.message || String(error) });
        }
      },

      listRepoJobs: (req: Request, res: Response): void => {
        const repo = service.getRepo(req.params.repoId);
        if (!repo) {
          res.status(404).json({ ok: false, error: 'Repository not found.' });
          return;
        }

        res.status(200).json({ ok: true, jobs: service.listJobs(req.params.repoId) });
      }
    };
  }
}
