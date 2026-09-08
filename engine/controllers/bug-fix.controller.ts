import { Request, Response } from 'express';
import { promises as fsPromises } from 'fs';
import os from 'os';
import path from 'path';
import { isTokenLimitExceededError, respondWithAgentError } from '../utils/agent-error.util';
import { WorkflowHistoryController } from './workflow-history.controller';
import { SpeckitWorkflowService } from '../services/speckit-workflow.service';

export class BugFixController {
  private static getRunId(req: Request): string {
    return String((req.body as { runId?: unknown }).runId ?? req.params.runId ?? '').trim();
  }

  public static async pollBugFlowStatus(req: Request, res: Response): Promise<void> {
    const runId = BugFixController.getRunId(req);
    if (!/^[A-Za-z0-9_-]+$/.test(runId)) {
      res.status(400).json({ ok: false, error: 'runId is required and must be valid.' });
      return;
    }

    req.params.runId = runId;
    await WorkflowHistoryController.fetchSpecificWorkflowHistory(req, res);
  }

  public static async restart(req: Request, res: Response): Promise<void> {
    const runId = BugFixController.getRunId(req);
    if (!/^[A-Za-z0-9_-]+$/.test(runId)) {
      res.status(400).json({ ok: false, error: 'runId is required and must be valid.' });
      return;
    }

    try {
      const workflowService = await BugFixController.createWorkflowService();
      const result = await workflowService.restartFlow(runId);
      res.status(200).json({ ok: true, ...result, executedAt: new Date().toISOString() });
    } catch (error: any) {
      const statusCode = error?.code === 'ENOENT' ? 400 : 500;
      res.status(statusCode).json({ ok: false, error: 'Failed to restart bug workflow.', details: error?.message || String(error) });
    }
  }

  public static async resume(req: Request, res: Response): Promise<void> {
    const runId = BugFixController.getRunId(req);
    const verdict = String((req.body as { option?: unknown }).option ?? '').trim().toLowerCase();
    if (!/^[A-Za-z0-9_-]+$/.test(runId)) {
      res.status(400).json({ ok: false, error: 'runId is required and must be valid.' });
      return;
    }
    if (verdict !== 'approve' && verdict !== 'reject') {
      res.status(400).json({ ok: false, error: 'option must be approve or reject.' });
      return;
    }

    try {
      const workflowService = await BugFixController.createWorkflowService();
      const result = await workflowService.resumeFlow(runId, verdict);
      res.status(200).json({ ok: true, ...result, executedAt: new Date().toISOString() });
    } catch (error: any) {
      const statusCode = error?.code === 'ENOENT' ? 400 : 500;
      res.status(statusCode).json({ ok: false, error: 'Failed to resume bug workflow.', details: error?.message || String(error) });
    }
  }

  public static async start(req: Request, res: Response): Promise<void> {
    const payload = req.body as {
      workItemNumber?: string;
      prompt?: string;
    };
    const workItemNumber = String(payload.workItemNumber ?? '').trim();
    const prompt = String(payload.prompt ?? '').trim();
    if (!workItemNumber && !prompt) {
      res.status(400).json({ ok: false, error: 'workItemNumber and prompt are required.' });
      return;
    }

    try {
      const workflowService = await BugFixController.createWorkflowService();
      const result = await workflowService.startFlow(workItemNumber, prompt);

      res.status(200).json({
        ok: true,
        ...result,
        promptReceived: true,
        executedAt: new Date().toISOString()
      });
    } catch (error: any) {
      if (isTokenLimitExceededError(error)) {
        respondWithAgentError(res, error, 'Failed to execute bug-fix step.');
        return;
      }

      const statusCode = error?.code === 'ENOENT' ? 400 : 500;
      res.status(statusCode).json({
        ok: false,
        error: 'Failed to execute bug-fix step.',
        details: error?.message || String(error)
      });
    }
  }

  private static async createWorkflowService(): Promise<SpeckitWorkflowService> {
    const configPath = path.join(os.homedir(), '.spadd', '.configs', 'onboarding-config.json');
    const config = JSON.parse(await fsPromises.readFile(configPath, 'utf8')) as {
      agenticFrameworkPat?: string;
      clonePath?: string;
    };
    return new SpeckitWorkflowService(
      String(config.clonePath ?? '').trim(),
      String(config.agenticFrameworkPat ?? '').trim()
    );
  }
}
