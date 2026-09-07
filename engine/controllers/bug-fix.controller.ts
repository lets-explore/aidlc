import { Request, Response } from 'express';
import { AgentHarnessWrapper } from '../sdkClients/agentHarnessWrapper';
import { AgentHarnessInitializeOptions } from '../sdkClients/IAgentHarnessService';
import { promises as fsPromises } from 'fs';
import os from 'os';
import path from 'path';
import { isTokenLimitExceededError, respondWithAgentError } from '../utils/agent-error.util';
import { WorkflowHistoryController } from './workflow-history.controller';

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
      const agentHarnessWrapper = await BugFixController.createAgentHarness();
      const result = await agentHarnessWrapper.restartBugFlow(runId);
      res.status(200).json({ ok: true, ...result, executedAt: new Date().toISOString() });
    } catch (error: any) {
      const statusCode = error?.code === 'ENOENT' ? 400 : 500;
      res.status(statusCode).json({ ok: false, error: 'Failed to restart bug workflow.', details: error?.message || String(error) });
    }
  }

  public static async start(req: Request, res: Response): Promise<void> {
    const payload = req.body as {
      workItemNumber?: string;
      prompt?: string;
      workflowId?: string;
      runId?: string;
    };
    const workItemNumber = String(payload.workItemNumber ?? '').trim();
    const prompt = String(payload.prompt ?? '').trim();
    const workflowId = String(payload.workflowId ?? '').trim();
    const runId = String(payload.runId ?? '').trim();
    if (!workItemNumber && !prompt) {
      res.status(400).json({ ok: false, error: 'workItemNumber and prompt are required.' });
      return;
    }

    try {
      const agentHarnessWrapper = await BugFixController.createAgentHarness();
      const result = await agentHarnessWrapper.startBugFlow(workItemNumber, prompt, runId);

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

  private static async createAgentHarness(): Promise<AgentHarnessWrapper> {
    const configPath = path.join(os.homedir(), '.spadd', '.configs', 'onboarding-config.json');
    const config = JSON.parse(await fsPromises.readFile(configPath, 'utf8')) as {
      codingAgent?: string;
      agenticFrameworkPat?: string;
      clonePath?: string;
    };
    const options: AgentHarnessInitializeOptions = {
      agentFrameworkSdk: String(config.codingAgent ?? '').trim() || 'copilot',
      patToken: String(config.agenticFrameworkPat ?? '').trim(),
      clonedRepoPath: String(config.clonePath ?? '').trim()
    };
    const agentHarnessWrapper = new AgentHarnessWrapper();
    await agentHarnessWrapper.initialize(options);
    return agentHarnessWrapper;
  }
}
