import { Request, Response } from 'express';
import { promises as fsPromises } from 'fs';
import os from 'os';
import path from 'path';
import { isTokenLimitExceededError, respondWithAgentError } from '../utils/agent-error.util';
import { WorkflowHistoryController } from './workflow-history.controller';
import { SpeckitWorkflowService } from '../services/speckit-workflow.service';

export class WorkflowController {
  private static startInProgress = false;

  private static getRunId(req: Request): string {
    return String((req.body as { runId?: unknown }).runId ?? req.params.runId ?? '').trim();
  }

  private static getWorkflowId(req: Request): string {
    return String((req.body as { workflow_id?: unknown }).workflow_id ?? req.query.workflow_id ?? '').trim();
  }

  private static validateIdentifiers(runId: string, workflowId: string, res: Response): boolean {
    if (!/^[A-Za-z0-9_-]+$/.test(runId)) {
      res.status(400).json({ ok: false, error: 'runId is required and must be valid.' });
      return false;
    }
    if (!/^[A-Za-z0-9_-]+$/.test(workflowId)) {
      res.status(400).json({ ok: false, error: 'workflow_id is required and must be valid.' });
      return false;
    }
    return true;
  }

  public static async pollWorkflowStatus(req: Request, res: Response): Promise<void> {
    const runId = WorkflowController.getRunId(req);
    const workflowId = WorkflowController.getWorkflowId(req);
    if (!WorkflowController.validateIdentifiers(runId, workflowId, res)) return;
    req.params.runId = runId;
    await WorkflowHistoryController.fetchSpecificWorkflowHistoryForWorkflow(req, res, workflowId);
  }

  public static async restart(req: Request, res: Response): Promise<void> {
    const runId = WorkflowController.getRunId(req);
    const workflowId = WorkflowController.getWorkflowId(req);
    if (!WorkflowController.validateIdentifiers(runId, workflowId, res)) return;

    try {
      const workflowService = await WorkflowController.createWorkflowService();
      const result = await workflowService.restartFlow(runId);
      res.status(200).json({ ok: true, workflow_id: workflowId, ...result, executedAt: new Date().toISOString() });
    } catch (error: any) {
      const statusCode = error?.code === 'ENOENT' ? 400 : 500;
      res.status(statusCode).json({ ok: false, error: 'Failed to restart workflow.', details: error?.message || String(error) });
    }
  }

  public static async resume(req: Request, res: Response): Promise<void> {
    const runId = WorkflowController.getRunId(req);
    const workflowId = WorkflowController.getWorkflowId(req);
    const payload = req.body as { option?: unknown; clarificationAnswers?: unknown; reviewFeedback?: unknown };
    const verdict = String(payload.option ?? '').trim().toLowerCase();
    if (!WorkflowController.validateIdentifiers(runId, workflowId, res)) return;
    if (verdict !== 'approve' && verdict !== 'edit' && verdict !== 'reject') {
      res.status(400).json({ ok: false, error: 'option must be approve, edit, or reject.' });
      return;
    }
    const reviewFeedback = typeof payload.reviewFeedback === 'string' ? payload.reviewFeedback.trim() : '';
    if (verdict === 'edit' && !reviewFeedback) {
      res.status(400).json({ ok: false, error: 'reviewFeedback is required when requesting plan changes.' });
      return;
    }
    if (reviewFeedback.length > 20000) {
      res.status(400).json({ ok: false, error: 'reviewFeedback must be 20,000 characters or fewer.' });
      return;
    }
    if (payload.clarificationAnswers !== undefined && !Array.isArray(payload.clarificationAnswers)) {
      res.status(400).json({ ok: false, error: 'clarificationAnswers must be an array.' });
      return;
    }

    const clarificationAnswers = (payload.clarificationAnswers ?? []).flatMap((answer: unknown) => {
      if (!answer || typeof answer !== 'object') return [];
      const item = answer as { questionId?: unknown; answer?: unknown };
      if (typeof item.questionId !== 'string' || typeof item.answer !== 'string') return [];
      return [{ questionId: item.questionId, answer: item.answer }];
    });
    if (clarificationAnswers.length !== ((payload.clarificationAnswers as unknown[] | undefined) ?? []).length) {
      res.status(400).json({ ok: false, error: 'Each clarification answer requires a questionId and answer.' });
      return;
    }

    try {
      await WorkflowHistoryController.applyClarificationAnswers(runId, workflowId, clarificationAnswers, verdict !== 'reject');
      const workflowService = await WorkflowController.createWorkflowService();
      const result = await workflowService.resumeFlow(runId, verdict, reviewFeedback);
      res.status(200).json({ ok: true, workflow_id: workflowId, ...result, executedAt: new Date().toISOString() });
    } catch (error: any) {
      const statusCode = error?.statusCode ?? (error?.code === 'ENOENT' ? 400 : 500);
      res.status(statusCode).json({ ok: false, error: 'Failed to resume workflow.', details: error?.message || String(error) });
    }
  }

  public static async kill(req: Request, res: Response): Promise<void> {
    const runId = WorkflowController.getRunId(req);
    const workflowId = WorkflowController.getWorkflowId(req);
    if (!WorkflowController.validateIdentifiers(runId, workflowId, res)) return;

    try {
      const workflowService = await WorkflowController.createWorkflowService();
      const result = await workflowService.killFlow(runId);
      res.status(200).json({ ok: true, workflow_id: workflowId, ...result, executedAt: new Date().toISOString() });
    } catch (error: any) {
      const statusCode = error?.code === 'ENOENT' ? 400 : 500;
      res.status(statusCode).json({ ok: false, error: 'Failed to kill workflow.', details: error?.message || String(error) });
    }
  }

  public static async start(req: Request, res: Response): Promise<void> {
    const payload = req.body as { workItemNumber?: string; prompt?: string; workflow_id?: string };
    const workItemNumber = String(payload.workItemNumber ?? '').trim();
    const prompt = String(payload.prompt ?? '').trim();
    const workflowId = String(payload.workflow_id ?? '').trim();
    if (!workflowControllerHasValidWorkflowId(workflowId)) {
      res.status(400).json({ ok: false, error: 'workflow_id is required and must be valid.' });
      return;
    }
    if (!workItemNumber && !prompt) {
      res.status(400).json({ ok: false, error: 'workItemNumber and prompt are required.' });
      return;
    }

    if (WorkflowController.startInProgress) {
      res.status(409).json({ ok: false, error: 'Another workflow is already being started.' });
      return;
    }

    WorkflowController.startInProgress = true;
    try {
      const activeRun = await WorkflowHistoryController.findActiveWorkflowRun();
      if (activeRun) {
        res.status(409).json({
          ok: false,
          error: 'Only one workflow can be active at a time. Please wait for run - ' + activeRun.runId,
          activeRunId: activeRun.runId,
          activeWorkflowId: activeRun.workflowId,
          activeStatus: activeRun.status
        });
        return;
      }

      const workflowService = await WorkflowController.createWorkflowService();
      const result = await workflowService.startFlow(workItemNumber, prompt, workflowId);
      res.status(200).json({ ok: true, workflow_id: workflowId, ...result, promptReceived: true, executedAt: new Date().toISOString() });
    } catch (error: any) {
      if (isTokenLimitExceededError(error)) {
        respondWithAgentError(res, error, 'Failed to execute workflow step.');
        return;
      }
      const statusCode = error?.code === 'ENOENT' ? 400 : 500;
      res.status(statusCode).json({ ok: false, error: 'Failed to execute workflow.', details: error?.message || String(error) });
    } finally {
      WorkflowController.startInProgress = false;
    }
  }

  private static async createWorkflowService(): Promise<SpeckitWorkflowService> {
    const configPath = path.join(os.homedir(), '.spadd', '.configs', 'onboarding-config.json');
    const config = JSON.parse(await fsPromises.readFile(configPath, 'utf8')) as { agenticFrameworkPat?: string; clonePath?: string };
    return new SpeckitWorkflowService(String(config.clonePath ?? '').trim(), String(config.agenticFrameworkPat ?? '').trim());
  }
}

function workflowControllerHasValidWorkflowId(workflowId: string): boolean {
  return /^[A-Za-z0-9_-]+$/.test(workflowId);
}
