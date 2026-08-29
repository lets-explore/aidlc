import { Request, Response } from 'express';
import { AgentHarnessWrapper } from '../sdkClients/agentHarnessWrapper';
import { AgentHarnessInitializeOptions } from '../sdkClients/IAgentHarnessService';
import { promises as fsPromises } from 'fs';
import os from 'os';
import path from 'path';
import { isTokenLimitExceededError, respondWithAgentError } from '../utils/agent-error.util';

type BugFixStep = 'assess' | 'fix' | 'test';

const BUG_FIX_STEPS = new Set<BugFixStep>(['assess', 'fix', 'test']);

export class BugFixController {
  public static async execute(req: Request, res: Response): Promise<void> {
    const step = String(req.params.step ?? '').trim().toLowerCase() as BugFixStep;
    const payload = req.body as {
      workItemNumber?: string;
      prompt?: string;
      workflowId?: string;
    };
    const workItemNumber = String(payload.workItemNumber ?? '').trim();
    const prompt = String(payload.prompt ?? '').trim();
    const workflowId = String(payload.workflowId ?? '').trim();

    if (!BUG_FIX_STEPS.has(step)) {
      res.status(400).json({ ok: false, error: 'step must be assess, fix, or test.' });
      return;
    }

    if (!workItemNumber && !prompt) {
      res.status(400).json({ ok: false, error: 'workItemNumber and prompt are required.' });
      return;
    }

    try {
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
      const result = await agentHarnessWrapper.executeBugfixStep(step, workItemNumber, prompt, workflowId);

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
}
