import { Request, Response } from 'express';
import { RepoPlatformService } from '../services/repo-platform.service';

export class JobController {
  public static create(service: RepoPlatformService) {
    return {
      get: (req: Request, res: Response): void => {
        const job = service.getJob(req.params.jobId);
        if (!job) {
          res.status(404).json({ ok: false, error: 'Job not found.' });
          return;
        }

        res.status(200).json({ ok: true, job });
      },

      logs: (req: Request, res: Response): void => {
        const job = service.getJob(req.params.jobId);
        if (!job) {
          res.status(404).json({ ok: false, error: 'Job not found.' });
          return;
        }

        res.status(200).json({ ok: true, logs: service.getJobLogs(req.params.jobId) });
      }
    };
  }
}
