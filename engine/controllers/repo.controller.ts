import { Request, Response } from 'express';
import { SpaddStep } from '../types';
import { RepoPlatformService } from '../services/repo-platform.service';

export class RepoController {
  public static create(service: RepoPlatformService) {
    // Helper to normalize Express params which can be string | string[]
    const paramToString = (v?: string | string[]): string | undefined => (Array.isArray(v) ? v[0] : v);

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
        const repoId = paramToString(req.params.repoId);
        if (!repoId) {
          res.status(400).json({ ok: false, error: 'repoId parameter is required.' });
          return;
        }

        const repo = service.getRepo(repoId);
        if (!repo) {
          res.status(404).json({ ok: false, error: 'Repository not found.' });
          return;
        }
        res.status(200).json({ ok: true, repo });
      },

      clone: async (req: Request, res: Response): Promise<void> => {
        const repoId = paramToString(req.params.repoId);
        if (!repoId) {
          res.status(400).json({ ok: false, error: 'repoId parameter is required.' });
          return;
        }

        try {
          const job = await service.queueClone(repoId);
          res.status(202).json({ ok: true, job });
        } catch (error: any) {
          res.status(404).json({ ok: false, error: error?.message || String(error) });
        }
      },

      pull: async (req: Request, res: Response): Promise<void> => {
        const repoId = paramToString(req.params.repoId);
        if (!repoId) {
          res.status(400).json({ ok: false, error: 'repoId parameter is required.' });
          return;
        }

        try {
          const job = await service.queuePull(repoId);
          res.status(202).json({ ok: true, job });
        } catch (error: any) {
          res.status(404).json({ ok: false, error: error?.message || String(error) });
        }
      },

      initSpeckit: async (req: Request, res: Response): Promise<void> => {
        const repoId = paramToString(req.params.repoId);
        if (!repoId) {
          res.status(400).json({ ok: false, error: 'repoId parameter is required.' });
          return;
        }

        try {
          const job = await service.queueSpeckitInit(repoId);
          res.status(202).json({ ok: true, job });
        } catch (error: any) {
          res.status(404).json({ ok: false, error: error?.message || String(error) });
        }
      },

      runSpaddStep: async (req: Request, res: Response): Promise<void> => {
        const stepParam = paramToString(req.params.step) as SpaddStep | undefined;
        const { feature } = req.body as { feature?: string };
        const allowed: SpaddStep[] = ['specify', 'plan', 'task', 'implement'];

        if (!stepParam || !allowed.includes(stepParam)) {
          res.status(400).json({ ok: false, error: 'Invalid step. Use specify|plan|task|implement.' });
          return;
        }

        if (!feature || typeof feature !== 'string') {
          res.status(400).json({ ok: false, error: 'Feature is required.' });
          return;
        }

        const repoId = paramToString(req.params.repoId);
        if (!repoId) {
          res.status(400).json({ ok: false, error: 'repoId parameter is required.' });
          return;
        }

        try {
          const job = await service.queueSpaddStep(repoId, stepParam, feature);
          res.status(202).json({ ok: true, job });
        } catch (error: any) {
          res.status(404).json({ ok: false, error: error?.message || String(error) });
        }
      },

      listRepoJobs: (req: Request, res: Response): void => {
        const repoId = paramToString(req.params.repoId);
        if (!repoId) {
          res.status(400).json({ ok: false, error: 'repoId parameter is required.' });
          return;
        }

        const repo = service.getRepo(repoId);
        if (!repo) {
          res.status(404).json({ ok: false, error: 'Repository not found.' });
          return;
        }

        res.status(200).json({ ok: true, jobs: service.listJobs(repoId) });
      }
    };
  }
}
