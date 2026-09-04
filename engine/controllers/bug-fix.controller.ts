import { Request, Response } from 'express';
import { AgentHarnessWrapper } from '../sdkClients/agentHarnessWrapper';
import { AgentHarnessInitializeOptions } from '../sdkClients/IAgentHarnessService';
import { promises as fsPromises } from 'fs';
import os from 'os';
import path from 'path';
import { isTokenLimitExceededError, respondWithAgentError } from '../utils/agent-error.util';

export class BugFixController {
  public static async start(req: Request, res: Response): Promise<void> {
    const payload = req.body as {
      workItemNumber?: string;
      prompt?: string;
      workflowId?: string;
    };
    const workItemNumber = String(payload.workItemNumber ?? '').trim();
    const prompt = String(payload.prompt ?? '').trim();
    const workflowId = String(payload.workflowId ?? '').trim();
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
      const result = await agentHarnessWrapper.startBugFlow(workItemNumber, prompt);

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
