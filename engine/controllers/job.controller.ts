import { Request, Response } from 'express';
import { RepoPlatformService } from '../services/repo-platform.service';

export class JobController {
  public static create(service: RepoPlatformService) {
    // helper to normalize req.params values which can be string | string[] | undefined
    const paramToString = (p: unknown): string | undefined => {
      if (typeof p === 'string') return p;
      if (Array.isArray(p) && p.length > 0) return p[0];
      return undefined;
    };

    return {
      get: (req: Request, res: Response): void => {
        const jobId = paramToString(req.params.jobId as unknown);
        if (!jobId) {
          res.status(400).json({ ok: false, error: 'Missing jobId parameter.' });
          return;
        }

        const job = service.getJob(jobId);
        if (!job) {
          res.status(404).json({ ok: false, error: 'Job not found.' });
          return;
        }

        res.status(200).json({ ok: true, job });
      },

      logs: (req: Request, res: Response): void => {
        const jobId = paramToString(req.params.jobId as unknown);
        if (!jobId) {
          res.status(400).json({ ok: false, error: 'Missing jobId parameter.' });
          return;
        }

        const job = service.getJob(jobId);
        if (!job) {
          res.status(404).json({ ok: false, error: 'Job not found.' });
          return;
        }

        res.status(200).json({ ok: true, logs: service.getJobLogs(jobId) });
      }
    };
  }
}
