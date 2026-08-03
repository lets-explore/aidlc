import { Request, Response } from 'express';
import { SpaddStep } from '../types';
import { SpaddService as SpaddService } from '../services/spadd.service';

export class SpaddApiController {
  public static create() {
    return {
      getConstitution: SpaddService.getConstitution,
      getDefaultConstitution: SpaddService.getDefaultConstitution,
      getAzureDevOpsConnection: SpaddService.getAzureDevOpsConnection,
      listFeatures: SpaddService.listFeatures,
      getSpecResult: SpaddService.getSpecResult,

      execute: async (req: Request, res: Response): Promise<any> => {
        const { step, context, model } = req.body;

        const validSteps: SpaddStep[] = ['specify', 'plan', 'task', 'implement'];
        if (!validSteps.includes(step as SpaddStep)) {
          return res.status(400).json({ error: 'Invalid Spadd step execution variant.' });
        }

        if (!context) {
          return res.status(400).json({ error: 'Missing context payload.' });
        }

        res.setHeader('Content-Type', 'text/plain; charset=utf-8');
        res.setHeader('Transfer-Encoding', 'chunked');

        switch (step) {
          case 'specify':
            SpaddService.specify(req, res);
            break;
          case 'plan':
            SpaddService.plan(req, res);
            break;
          case 'tasks':
            SpaddService.tasks(req, res);
            break;
          case 'implement':
            SpaddService.implement(req, res);
            break;
          default:
            res.status(400).json({
              error: 'Invalid command. Allowed commands: specify, plan, tasks, implement.'
            });
        }
      }
    };
  }
}
