import { randomUUID } from 'crypto';
import { ChildProcess, spawn } from 'child_process';
import { appendFile, mkdir, readFile, readdir, rm, writeFile } from 'fs/promises';
import os from 'os';
import path from 'path';
import { CommandHelperService } from './command-helper.service';

export type SpeckitWorkflowResponse = {
  workflowId: string;
  step: string;
  workItemNumber: string;
  message: string;
};

type WorkflowResult = {
  runId?: string;
  workflowId?: string;
  status: string;
  currentStepId?: string;
  currentStepIndex?: number;
  error?: string;
};

type WorkflowTokenUsageRecord = {
  model: string;
  inputTokens: number;
  outputTokens: number;
  reasoningTokens: number;
  cacheReadTokens: number;
  cacheWriteTokens: number;
  totalNanoAiu: number;
  timestamp: string;
  sessionId: string;
  module: string;
  activity: string;
  step: string;
};

export class SpeckitWorkflowService {
  private static readonly detachedProcesses = new Map<string, ChildProcess>();
  private readonly commandHelperService: CommandHelperService;

  constructor(
    private readonly clonedRepoPath: string,
    private readonly patToken: string,
    commandHelperService?: CommandHelperService
  ) {
    this.commandHelperService = commandHelperService ?? new CommandHelperService();
  }

  public async startFlow(workItemNumber: string, prompt: string, workflowId: string): Promise<SpeckitWorkflowResponse> {
    const normalizedWorkItemNumber = String(workItemNumber || '').trim();
    const normalizedPrompt = String(prompt || '').trim();
    const normalizedWorkflowId = String(workflowId || '').trim();
    if (!normalizedWorkItemNumber && !normalizedPrompt) {
      throw new Error('Either workItemNumber or prompt is required for startFlow.');
    }
    if (!normalizedWorkflowId) throw new Error('workflow_id is required for startFlow.');
    if (['feature', 'quick-feature'].includes(normalizedWorkflowId) && normalizedWorkItemNumber && !/^\d+$/.test(normalizedWorkItemNumber)) {
      throw new Error('Feature work item number must be numeric.');
    }
    const normalizedSlug = this.normalizeBugSlug(normalizedWorkItemNumber, normalizedPrompt);
    const humanLoopEnabled = await this.isHumanLoopEnabled();
    const technologyPlatform = await this.getConfiguredTechnologyPlatform();

    const workflowResult = await this.startDetachedWorkflow(
      this.buildWorkflowRunCommand(normalizedWorkflowId, normalizedWorkItemNumber, normalizedPrompt, normalizedSlug, humanLoopEnabled, technologyPlatform),
      normalizedWorkflowId,
      normalizedSlug
    );

    return {
      workflowId: workflowResult.workflowId || randomUUID(),
      step: workflowResult.currentStepId || 'assess',
      workItemNumber: normalizedWorkItemNumber,
      message: JSON.stringify(workflowResult)
    };
  }

  public async restartFlow(runId: string): Promise<SpeckitWorkflowResponse> {
    const normalizedRunId = String(runId || '').trim();
    if (!normalizedRunId) {
      throw new Error('runId is required for restartFlow.');
    }

    const commandResult = await this.runWorkflowCommand(['workflow', 'resume', normalizedRunId, '--json']);
    await this.appendWorkflowProcessOutput(normalizedRunId, commandResult.stdout, commandResult.stderr, commandResult.exitCode);
    const workflowResult = this.parseWorkflowResult(commandResult.stdout);

    return {
      workflowId: workflowResult.workflowId || normalizedRunId,
      step: workflowResult.currentStepId || 'assess',
      workItemNumber: '',
      message: JSON.stringify(workflowResult)
    };
  }

  private async getGateVerdictInput(runId: string): Promise<string> {
    const runDirectory = path.join(this.clonedRepoPath, '.specify', 'workflows', 'runs', runId);
    const state = JSON.parse(await readFile(path.join(runDirectory, 'state.json'), 'utf8')) as {
      workflow_id?: unknown;
      current_step_id?: unknown;
    };
    const workflowId = String(state.workflow_id ?? '').trim();
    const stepId = String(state.current_step_id ?? '').trim();
    if (!/^[A-Za-z0-9_-]+$/.test(workflowId) || !/^[A-Za-z0-9_-]+$/.test(stepId)) return 'verdict';

    const workflowPath = path.join(this.clonedRepoPath, '.specify', 'workflows', workflowId, 'workflow.yml');
    const workflow = await readFile(workflowPath, 'utf8').catch((error: NodeJS.ErrnoException) => {
      if (error.code === 'ENOENT') return '';
      throw error;
    });
    let currentStepFound = false;

    for (const line of workflow.split(/\r?\n/)) {
      const stepMatch = line.match(/^\s*-\s+id:\s*["']?([A-Za-z0-9_-]+)["']?\s*(?:#.*)?$/);
      if (stepMatch) {
        if (currentStepFound) break;
        currentStepFound = stepMatch[1] === stepId;
        continue;
      }
      if (!currentStepFound) continue;

      const inputMatch = line.match(/^\s+verdict_input:\s*(.*?)\s*(?:#.*)?$/);
      if (!inputMatch) continue;
      const verdictInput = inputMatch[1].replace(/^(["'])(.*)\1$/, '$2').trim();
      if (!/^[A-Za-z_][A-Za-z0-9_-]*$/.test(verdictInput)) {
        throw new Error(`Workflow gate '${stepId}' has an invalid verdict_input.`);
      }
      return verdictInput;
    }

    return 'verdict';
  }

  public async resumeFlow(runId: string, verdict: 'approve' | 'edit' | 'reject', reviewFeedback = ''): Promise<SpeckitWorkflowResponse> {
    const normalizedRunId = String(runId || '').trim();
    if (!/^[A-Za-z0-9_-]+$/.test(normalizedRunId)) {
      throw new Error('runId is required for resumeFlow.');
    }

    const verdictInput = await this.getGateVerdictInput(normalizedRunId);
    const resumeArgs = [
      'workflow',
      'resume',
      normalizedRunId,
      '--input',
      `${verdictInput}=${verdict}`
    ];
    if (verdict === 'edit') {
      const feedback = String(reviewFeedback || '').trim();
      if (!feedback) throw new Error('Plan review feedback is required when requesting changes.');
      if (feedback.length > 20000) throw new Error('Plan review feedback must be 20,000 characters or fewer.');

      const relativeFeedbackPath = path.posix.join('.specify', 'workflows', 'runs', normalizedRunId, 'plan-review-feedback.md');
      const feedbackPath = path.join(this.clonedRepoPath, ...relativeFeedbackPath.split('/'));
      await writeFile(feedbackPath, `${feedback}\n`, 'utf8');
      resumeArgs.push('--input', `plan_feedback_path=${relativeFeedbackPath}`);
    }
    resumeArgs.push('--json');

    const commandResult = await this.runWorkflowCommand(resumeArgs);
    await this.appendWorkflowProcessOutput(normalizedRunId, commandResult.stdout, commandResult.stderr, commandResult.exitCode);
    const workflowResult = this.parseWorkflowResult(commandResult.stdout);

    return {
      workflowId: workflowResult.workflowId || normalizedRunId,
      step: workflowResult.currentStepId || 'assess',
      workItemNumber: '',
      message: JSON.stringify(workflowResult)
    };
  }

  public async killFlow(runId: string): Promise<{ runId: string; killed: boolean; status: string }> {
    const normalizedRunId = String(runId || '').trim();
    if (!/^[A-Za-z0-9_-]+$/.test(normalizedRunId)) {
      throw new Error('runId is required for killFlow.');
    }

    const child = SpeckitWorkflowService.detachedProcesses.get(normalizedRunId);
    if (child?.pid) {
      if (process.platform === 'win32') {
        const result = await this.commandHelperService.runCommand('taskkill', ['/PID', String(child.pid), '/T', '/F']);
        if (!result.ok) {
          throw new Error(result.stderr.trim() || result.stdout.trim() || result.spawnError || 'Failed to terminate workflow process.');
        }
      } else if (!child.kill('SIGTERM')) {
        throw new Error('Failed to terminate workflow process.');
      }
    }

    SpeckitWorkflowService.detachedProcesses.delete(normalizedRunId);
    await rm(path.join(this.clonedRepoPath, '.specify', 'workflows', 'runs', normalizedRunId), { recursive: true, force: true });

    return { runId: normalizedRunId, killed: Boolean(child?.pid), status: child?.pid ? 'aborted' : 'not-running' };
  }

  private async runWorkflowCommand(args: string[]) {
    const commandEnv = await this.getWorkflowCommandEnvironment();
    const commandResult = await this.commandHelperService.runCommand('specify', args, this.clonedRepoPath, {
      timeoutMs: 1800000,
      env: {
        ...commandEnv,
        COPILOT_GITHUB_TOKEN: this.patToken,
        GH_TOKEN: this.patToken,
        GITHUB_TOKEN: this.patToken
      }
    });

    if (!commandResult.ok) {
      throw new Error(
        commandResult.stderr.trim() ||
        commandResult.stdout.trim() ||
        commandResult.spawnError ||
        `Spec Kit workflow command failed with exit code ${commandResult.exitCode}.`
      );
    }

    return commandResult;
  }

  private async startDetachedWorkflow(args: string[], workflowId: string, slug: string): Promise<WorkflowResult> {
    const existingRunIds = await this.getWorkflowRunIds(workflowId);
    const commandEnv = {
      ...(await this.getWorkflowCommandEnvironment()),
      COPILOT_GITHUB_TOKEN: this.patToken,
      GH_TOKEN: this.patToken,
      GITHUB_TOKEN: this.patToken
    };
    const child = spawn('specify', args, {
      cwd: this.clonedRepoPath,
      detached: true,
      stdio: ['pipe', 'pipe', 'pipe'],
      windowsHide: true,
      env: commandEnv
    });

    let stdout = '';
    let stderr = '';
    let runId: string | null = null;
    const childState: { exitCode: number | null; error?: Error } = { exitCode: null };
    child.stdout?.on('data', (chunk: Buffer | string) => { stdout += chunk.toString(); });
    child.stderr?.on('data', (chunk: Buffer | string) => { stderr += chunk.toString(); });
    child.once('error', (error) => {
      childState.error = error;
    });
    child.once('close', (code, signal) => {
      childState.exitCode = code;
      void this.writeWorkflowProcessOutput(workflowId, slug, this.parseProcessRunId(stdout) || runId, stdout, stderr, code, signal);
    });

    child.stdin?.end();
    child.unref();

    const registrationDeadline = Date.now() + 15000;
    while (Date.now() < registrationDeadline) {
      if (childState.error) {
        throw new Error(`Failed to start workflow '${workflowId}': ${childState.error.message}`);
      }

      const statusResult = await this.runWorkflowCommand(['workflow', 'status', '--json']);
      const workflowResult = this.parseWorkflowStatus(statusResult.stdout, workflowId, existingRunIds);
      if (workflowResult) {
        runId = workflowResult.runId || null;
        if (workflowResult.runId && childState.exitCode === null) {
          SpeckitWorkflowService.detachedProcesses.set(workflowResult.runId, child);
          child.once('close', () => SpeckitWorkflowService.detachedProcesses.delete(workflowResult.runId!));
        }
        return workflowResult;
      }

      const outputRunId = this.parseProcessRunId(stdout);
      if (outputRunId) {
        runId = outputRunId;
        if (childState.exitCode === null) {
          SpeckitWorkflowService.detachedProcesses.set(outputRunId, child);
          child.once('close', () => SpeckitWorkflowService.detachedProcesses.delete(outputRunId));
        }
        return { runId: outputRunId, workflowId, status: 'created' };
      }

      if (childState.exitCode !== null && childState.exitCode !== 0) {
        const output = stderr.trim() || stdout.trim();
        throw new Error(output || `Workflow '${workflowId}' exited with code ${childState.exitCode} before registering a run.`);
      }

      await new Promise<void>((resolve) => setTimeout(resolve, 250));
    }

    throw new Error(`Detached workflow '${workflowId}' started, but its run ID was not available yet.`);
  }

  private async getWorkflowCommandEnvironment(): Promise<NodeJS.ProcessEnv> {
    const pathKey = Object.keys(process.env).find((key) => key.toLowerCase() === 'path') || 'PATH';
    const currentPath = process.env[pathKey] || '';
    const candidateDirectories = [
      path.join(os.homedir(), '.spadd', 'npm-global'),
      path.join(os.homedir(), '.spadd', 'tools', 'uv'),
      path.join(os.homedir(), '.spadd', 'tools', 'uv', 'bin'),
      path.join(process.env.APPDATA ?? '', 'npm'),
      path.join(process.env.LOCALAPPDATA ?? '', 'Microsoft', 'WinGet', 'Links')
    ].filter((directory) => directory && directory !== '.');

    try {
      const packagesDirectory = path.join(process.env.LOCALAPPDATA ?? '', 'Microsoft', 'WinGet', 'Packages');
      const packageEntries = await readdir(packagesDirectory, { withFileTypes: true });
      candidateDirectories.push(...packageEntries
        .filter((entry) => entry.isDirectory() && /^GitHub\.Copilot_/i.test(entry.name))
        .map((entry) => path.join(packagesDirectory, entry.name)));
    } catch {
      // The optional WinGet package directory may not exist on this machine.
    }

    const pathEntries = currentPath.split(path.delimiter).filter(Boolean);
    const mergedPathEntries = [...candidateDirectories, ...pathEntries].filter((entry, index, entries) =>
      entries.findIndex((candidate) => candidate.toLowerCase() === entry.toLowerCase()) === index
    );
    const copilotShimDirectory = await this.ensureCopilotCommandShim(mergedPathEntries);
    const workflowPathEntries = copilotShimDirectory
      ? [copilotShimDirectory, ...mergedPathEntries.filter((entry) => entry.toLowerCase() !== copilotShimDirectory.toLowerCase())]
      : mergedPathEntries;

    let azureDevOpsPat = '';
    let copilotByokEnvironment: NodeJS.ProcessEnv = {};
    let onboardingConfig: {
      repositoryPat?: unknown;
      copilotByokEnabled?: unknown;
      activeCopilotByokProfileId?: unknown;
      copilotByokProfiles?: Array<{
        id?: unknown;
        type?: unknown;
        baseUrl?: unknown;
        modelId?: unknown;
        wireModel?: unknown;
        apiKey?: unknown;
        wireApi?: unknown;
        azureApiVersion?: unknown;
      }>;
    } | null = null;
    try {
      const onboardingConfigPath = path.join(os.homedir(), '.spadd', '.configs', 'onboarding-config.json');
      onboardingConfig = JSON.parse(await readFile(onboardingConfigPath, 'utf8'));
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error;
    }

    if (onboardingConfig) {
      azureDevOpsPat = String(onboardingConfig.repositoryPat ?? '').trim();
      if (onboardingConfig.copilotByokEnabled === true) {
        const activeProfileId = String(onboardingConfig.activeCopilotByokProfileId ?? '').trim();
        const profile = onboardingConfig.copilotByokProfiles?.find((candidate) => String(candidate.id ?? '') === activeProfileId);
        const providerType = String(profile?.type ?? '').trim().toLowerCase();
        const baseUrl = String(profile?.baseUrl ?? '').trim();
        const modelId = String(profile?.modelId ?? '').trim();
        if (!profile || !['openai', 'azure', 'anthropic'].includes(providerType) || !baseUrl || !modelId) {
          throw new Error('Copilot BYOK is enabled but its active provider profile is incomplete. Reconfigure the profile in onboarding.');
        }

        const wireModel = String(profile.wireModel ?? '').trim() || modelId;
        copilotByokEnvironment = {
          COPILOT_PROVIDER_BASE_URL: baseUrl,
          COPILOT_PROVIDER_TYPE: providerType,
          COPILOT_PROVIDER_MODEL_ID: modelId,
          COPILOT_PROVIDER_WIRE_MODEL: wireModel,
          COPILOT_MODEL: wireModel,
          COPILOT_PROVIDER_API_KEY: String(profile.apiKey ?? ''),
          COPILOT_PROVIDER_BEARER_TOKEN: '',
          COPILOT_PROVIDER_API_KEY_COMMAND: '',
          COPILOT_PROVIDER_HEADERS: '',
          COPILOT_PROVIDER_TRANSPORT: 'http',
          COPILOT_PROVIDER_WIRE_API: providerType === 'anthropic' ? '' : String(profile.wireApi ?? 'completions'),
          COPILOT_PROVIDER_AZURE_API_VERSION: providerType === 'azure' ? String(profile.azureApiVersion ?? '') : ''
        };
      }
    }

    return {
      ...process.env,
      [pathKey]: workflowPathEntries.join(path.delimiter),
      PYTHONUTF8: process.env.PYTHONUTF8 || '1',
      PYTHONIOENCODING: process.env.PYTHONIOENCODING || 'utf-8',
      LANG: process.env.LANG || 'C.UTF-8',
      LC_ALL: process.env.LC_ALL || 'C.UTF-8',
      NO_COLOR: process.env.NO_COLOR || '1',
      CLICOLOR: process.env.CLICOLOR || '0',
      FORCE_COLOR: process.env.FORCE_COLOR || '0',
      TERM: process.env.TERM || 'dumb',
      ...copilotByokEnvironment,
      ...(azureDevOpsPat ? { AZURE_DEVOPS_EXT_PAT: azureDevOpsPat } : {})
    };
  }

  private async ensureCopilotCommandShim(pathEntries: string[]): Promise<string | null> {
    if (process.platform !== 'win32') return null;

    for (const directory of pathEntries) {
      try {
        const entries = await readdir(directory);
        if (entries.some((entry) => entry.toLowerCase() === 'copilot.cmd')) return null;
      } catch {
        // Ignore unavailable PATH entries.
      }
    }

    let executablePath = '';
    for (const executableName of ['copilot.exe', 'copilot.bat']) {
      for (const directory of pathEntries) {
        try {
          const entries = await readdir(directory);
          const match = entries.find((entry) => entry.toLowerCase() === executableName);
          if (match) {
            executablePath = path.join(directory, match);
            break;
          }
        } catch {
          // Ignore unavailable PATH entries.
        }
      }
      if (executablePath) break;
    }
    if (!executablePath) return null;

    const shimDirectory = path.join(os.homedir(), '.spadd', 'tools', 'copilot-cli-shim');
    const shimPath = path.join(shimDirectory, 'copilot.cmd');
    const invocation = path.extname(executablePath).toLowerCase() === '.bat'
      ? `call "${executablePath}" %*`
      : `"${executablePath}" %*`;
    await mkdir(shimDirectory, { recursive: true });
    await writeFile(shimPath, `@echo off\r\n${invocation}\r\nexit /b %ERRORLEVEL%\r\n`, 'utf8');
    return shimDirectory;
  }

  private async getWorkflowRunIds(workflowId: string): Promise<Set<string>> {
    try {
      const statusResult = await this.runWorkflowCommand(['workflow', 'status', '--json']);
      const parsed = JSON.parse(String(statusResult.stdout || '{}')) as { runs?: Array<{ run_id?: unknown; workflow_id?: unknown }> };
      return new Set((parsed.runs || [])
        .filter((run) => String(run.workflow_id ?? '').trim() === workflowId)
        .map((run) => String(run.run_id ?? '').trim())
        .filter(Boolean));
    } catch {
      return new Set();
    }
  }

  private parseProcessRunId(output: string): string | null {
    const match = String(output || '').match(/"(?:run_id|runId)"\s*:\s*"([A-Za-z0-9_-]+)"/);
    return match?.[1] || null;
  }

  private async writeWorkflowProcessOutput(workflowId: string, slug: string, runId: string | null, stdout: string, stderr: string, code: number | null, signal: NodeJS.Signals | null): Promise<void> {
    const outputDirectory = await this.getWorkflowArtifactDirectory(workflowId, slug);
    const outputPath = path.join(outputDirectory, 'workflow-process.log');
    const output = [
      `workflow_id=${workflowId}`,
      `run_id=${runId ?? 'unknown'}`,
      `exit_code=${code ?? 'null'}`,
      `signal=${signal ?? 'null'}`,
      '',
      '[stdout]',
      stdout,
      '',
      '[stderr]',
      stderr
    ].join('\n');

    try {
      await mkdir(outputDirectory, { recursive: true });
      await appendFile(outputPath, `${output}\n`, 'utf8');
      if (runId) {
        await this.writeWorkflowBranchMetadata(runId, workflowId, outputDirectory);
        await this.appendWorkflowStateOutputToProcessLog(workflowId, runId, outputPath);
        await this.appendWorkflowTokenUsageFromState(runId, workflowId);
      }
    } catch {
      // Process output must not affect workflow completion or status handling.
    }
  }

  private async writeWorkflowBranchMetadata(runId: string, workflowId: string, artifactDirectory: string): Promise<void> {
    if (!/^[A-Za-z0-9_-]+$/.test(runId)) return;

    const runDirectory = path.join(this.clonedRepoPath, '.specify', 'workflows', 'runs', runId);
    const statePath = path.join(runDirectory, 'state.json');
    let branchName = '';
    try {
      const state = JSON.parse(await readFile(statePath, 'utf8')) as { step_results?: Record<string, unknown> };
      for (const stepResult of Object.values(state.step_results ?? {})) {
        if (!stepResult || typeof stepResult !== 'object') continue;
        const output = (stepResult as Record<string, unknown>).output;
        if (!output || typeof output !== 'object') continue;
        const stdout = String((output as Record<string, unknown>).stdout ?? '');
        for (const match of stdout.matchAll(/Pushed\s+([A-Za-z0-9][A-Za-z0-9._/-]*)\s+to\s+origin/gi)) {
          branchName = match[1];
        }
      }
    } catch {
      // Fall back to the branch checked out when this workflow process exits.
    }

    if (!branchName) {
      const branchResult = await this.commandHelperService.runCommand('git', ['branch', '--show-current'], this.clonedRepoPath, { shell: false });
      branchName = branchResult.ok ? String(branchResult.stdout || '').trim() : '';
    }
    if (!/^[A-Za-z0-9][A-Za-z0-9._/-]*$/.test(branchName) || branchName.includes('..') || branchName.includes('//')) return;

    const repositoryRoot = path.resolve(this.clonedRepoPath);
    const artifactRoot = path.relative(repositoryRoot, path.resolve(artifactDirectory)).replace(/\\/g, '/');
    const allowedRoot = workflowId === 'bug' ? '.specify/bugs/' : 'specs/';
    if (!artifactRoot.startsWith(allowedRoot) || artifactRoot.split('/').some((part) => part === '..')) return;

    await writeFile(path.join(runDirectory, 'branch.json'), JSON.stringify({
      workflowId,
      branchName,
      artifactRoot
    }), 'utf8');
  }

  private async getWorkflowArtifactDirectory(workflowId: string, slug: string): Promise<string> {
    if (workflowId === 'bug') {
      return path.join(this.clonedRepoPath, '.specify', 'bugs', slug);
    }

    const specsRoot = path.resolve(this.clonedRepoPath, 'specs');
    try {
      const featureJsonPath = path.join(this.clonedRepoPath, '.specify', 'feature.json');
      const feature = JSON.parse(await readFile(featureJsonPath, 'utf8')) as { feature_directory?: unknown };
      const featureDirectory = String(feature.feature_directory ?? '').trim();
      const resolvedFeatureDirectory = path.resolve(this.clonedRepoPath, featureDirectory);
      if (featureDirectory && resolvedFeatureDirectory.startsWith(`${specsRoot}${path.sep}`)) {
        return resolvedFeatureDirectory;
      }
    } catch {
      // Fall back to the slug path for older or incomplete feature runs.
    }

    return path.join(specsRoot, slug);
  }

  private async appendWorkflowTokenUsageFromState(runId: string, workflowId: string): Promise<void> {
    const tokenUsage = await this.readWorkflowTokenUsageFromState(runId, workflowId);
    if (tokenUsage.length === 0) return;
    await this.appendWorkflowTokenRecords(runId, tokenUsage);
  }

  private async readWorkflowTokenUsageFromState(runId: string, workflowId: string): Promise<WorkflowTokenUsageRecord[]> {
    try {
      const runDirectory = path.join(this.clonedRepoPath, '.specify', 'workflows', 'runs', runId);
      const inputs = JSON.parse(await readFile(path.join(runDirectory, 'inputs.json'), 'utf8')) as {
        spec?: unknown;
        inputs?: { spec?: unknown };
      };
      const spec = String(inputs.inputs?.spec ?? inputs.spec ?? '');
      const slug = spec.match(/(?:^|\|\s*)slug=([^|]+)/i)?.[1]?.trim();
      if (!slug) return [];

      const artifactDirectory = await this.getWorkflowArtifactDirectory(workflowId, slug);
      const processLogPaths = workflowId === 'bug'
        ? [
            path.join(this.clonedRepoPath, '.specify', 'workflows', 'bugs', slug, 'workflow-process.log'),
            path.join(artifactDirectory, 'workflow-process.log')
          ]
        : [path.join(artifactDirectory, 'workflow-process.log')];
      let processLog = '';
      for (const processLogPath of processLogPaths) {
        try {
          processLog = await readFile(processLogPath, 'utf8');
          if (processLog) break;
        } catch (error) {
          if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error;
        }
      }
      if (!processLog) return [];

      const statePath = path.join(runDirectory, 'state.json');
      const state = JSON.parse(await readFile(statePath, 'utf8')) as {
        current_step_id?: unknown;
        step_results?: Record<string, { output?: { command?: unknown; prompt?: unknown } }>;
      };
      const stepIdsBySkillName = new Map<string, string[]>();
      for (const [stepId, step] of Object.entries(state.step_results ?? {})) {
        const command = typeof step.output?.command === 'string' ? step.output.command : '';
        const prompt = typeof step.output?.prompt === 'string' ? step.output.prompt : '';
        const invocation = command || prompt;
        const skillMatch = invocation.match(/(?:^|[\s/])(speckit(?:[.-][A-Za-z0-9_-]+)+)/i);
        if (!skillMatch) continue;

        const skillName = skillMatch[1].toLowerCase().replace(/\./g, '-');
        const matchingSteps = stepIdsBySkillName.get(skillName) ?? [];
        matchingSteps.push(stepId);
        stepIdsBySkillName.set(skillName, matchingSteps);
      }

      const skillOccurrences = new Map<string, number>();
      const skillMarkers = [...processLog.matchAll(/●\s+skill\(([^)]+)\)/g)];
      const records: WorkflowTokenUsageRecord[] = [];

      for (let markerIndex = 0; markerIndex < skillMarkers.length; markerIndex += 1) {
        const marker = skillMarkers[markerIndex];
        const skillName = marker[1].trim().toLowerCase().replace(/\./g, '-');
        const matchingSteps = stepIdsBySkillName.get(skillName) ?? [];
        const occurrence = skillOccurrences.get(skillName) ?? 0;
        skillOccurrences.set(skillName, occurrence + 1);
        const workflowStepId = matchingSteps.length > 0
          ? matchingSteps[Math.min(occurrence, matchingSteps.length - 1)]
          : String(state.current_step_id ?? '').trim() || skillName || runId;
        const segmentStart = (marker.index ?? 0) + marker[0].length;
        const segmentEnd = skillMarkers[markerIndex + 1]?.index ?? processLog.length;
        const output = processLog.slice(segmentStart, segmentEnd);
        if (!/Tokens\s+↑\s+[\d.]+/i.test(output)) continue;

        const fallbackRecords = this.parseWorkflowTokenUsage(output, runId, workflowId, workflowStepId, runId);
        const sessionIds = [...new Set(
          [...output.matchAll(/Resume\s+copilot\s+--resume=([A-Za-z0-9-]+)/g)].map((match) => match[1])
        )];

        if (sessionIds.length === 0) {
          records.push(...fallbackRecords);
          continue;
        }

        for (const sessionId of sessionIds) {
          const copilotSessionRecords = await this.readWorkflowTokenUsageFromCopilotSessionMemory(
            sessionId,
            workflowId,
            workflowStepId,
            output,
            workflowStepId
          );
          if (copilotSessionRecords) {
            records.push(...copilotSessionRecords);
          } else {
            records.push(...fallbackRecords.filter((record) => record.sessionId === sessionId));
          }
        }
      }

      return records;
    } catch {
      return [];
    }
  }

  private async readWorkflowTokenUsageFromCopilotSessionMemory(
    sessionId: string,
    workflowId: string,
    stepId: string,
    stepOutput: string,
    activityOverride?: string
  ): Promise<WorkflowTokenUsageRecord[] | null> {
    const eventsPath = path.join(os.homedir(), '.copilot', 'session-state', sessionId, 'events.jsonl');
    let eventsContent: string;
    try {
      eventsContent = await readFile(eventsPath, 'utf8');
    } catch {
      return null;
    }

    let shutdownData: Record<string, unknown> | null = null;
    let shutdownTimestamp: string | undefined;
    for (const line of eventsContent.split(/\r?\n/)) {
      if (!line.trim()) continue;
      try {
        const event = JSON.parse(line) as { type?: unknown; timestamp?: unknown; data?: unknown };
        if (event.type === 'session.shutdown' && event.data && typeof event.data === 'object') {
          shutdownData = event.data as Record<string, unknown>;
          shutdownTimestamp = typeof event.timestamp === 'string' ? event.timestamp : undefined;
        }
      } catch {
        // Ignore malformed or partial JSONL lines.
      }
    }
    if (!shutdownData) return null;

    const modelMetrics = shutdownData.modelMetrics;
    const metrics = modelMetrics && typeof modelMetrics === 'object'
      ? Object.entries(modelMetrics as Record<string, unknown>)
      : [];
    const tokenDetails = shutdownData.tokenDetails && typeof shutdownData.tokenDetails === 'object'
      ? shutdownData.tokenDetails as Record<string, unknown>
      : {};
    const toCount = (value: unknown): number => {
      const count = Number(value);
      return Number.isFinite(count) && count >= 0 ? Math.round(count) : 0;
    };
    const detailCount = (key: string): number => {
      const detail = tokenDetails[key];
      return detail && typeof detail === 'object'
        ? toCount((detail as Record<string, unknown>).tokenCount)
        : 0;
    };
    const skillNames = [...stepOutput.matchAll(/●\s+skill\(([^)]+)\)/g)].map((match) => match[1].trim());
    const activity = activityOverride || skillNames[skillNames.length - 1] || 'workflowExecution';
    const timestamp = shutdownTimestamp && !Number.isNaN(Date.parse(shutdownTimestamp))
      ? new Date(shutdownTimestamp).toISOString()
      : new Date().toISOString();

    if (metrics.length === 0) {
      const model = String(shutdownData.currentModel ?? '').trim();
      const inputTokens = detailCount('input');
      const outputTokens = detailCount('output');
      if (!model || inputTokens + outputTokens + detailCount('cache_read') + detailCount('cache_write') === 0) {
        return null;
      }
      return [{
        model,
        inputTokens,
        outputTokens,
        reasoningTokens: 0,
        cacheReadTokens: detailCount('cache_read'),
        cacheWriteTokens: detailCount('cache_write'),
        totalNanoAiu: toCount(shutdownData.totalNanoAiu),
        timestamp,
        sessionId,
        module: `${workflowId}-workflow`,
        activity,
        step: stepId
      }];
    }

    const records = metrics.flatMap(([model, rawMetrics]) => {
      if (!rawMetrics || typeof rawMetrics !== 'object') return [];
      const metric = rawMetrics as Record<string, unknown>;
      const usage = metric.usage && typeof metric.usage === 'object'
        ? metric.usage as Record<string, unknown>
        : {};
      const record: WorkflowTokenUsageRecord = {
        model,
        inputTokens: toCount(usage.inputTokens),
        outputTokens: toCount(usage.outputTokens),
        reasoningTokens: toCount(usage.reasoningTokens),
        cacheReadTokens: toCount(usage.cacheReadTokens),
        cacheWriteTokens: toCount(usage.cacheWriteTokens),
        totalNanoAiu: toCount(metric.totalNanoAiu),
        timestamp,
        sessionId,
        module: `${workflowId}-workflow`,
        activity,
        step: stepId
      };
      return record.inputTokens + record.outputTokens + record.reasoningTokens + record.cacheReadTokens + record.cacheWriteTokens > 0
        ? [record]
        : [];
    });

    return records.length > 0 ? records : null;
  }

  private async appendWorkflowStateOutputToProcessLog(workflowId: string, runId: string, outputPath: string): Promise<void> {
    for (let attempt = 0; attempt < 5; attempt += 1) {
      try {
        const statePath = path.join(this.clonedRepoPath, '.specify', 'workflows', 'runs', runId, 'state.json');
        const state = JSON.parse(await readFile(statePath, 'utf8')) as {
          step_results?: Record<string, { output?: { stdout?: unknown; stderr?: unknown } }>;
        };
        const stateOutput = Object.entries(state.step_results ?? [])
          .map(([stepId, step]) => [
            `[step=${stepId}]`,
            '[stdout]',
            String(step.output?.stdout ?? ''),
            '[stderr]',
            String(step.output?.stderr ?? '')
          ].join('\n'))
          .join('\n\n');

        if (!stateOutput.trim()) return;
        await appendFile(outputPath, `[workflow-state-output]\n${stateOutput}\n\n`, 'utf8');
        return;
      } catch {
        await new Promise<void>((resolve) => setTimeout(resolve, 500));
      }
    }
  }

  private async appendWorkflowTokenRecords(runId: string, tokenUsage: ReturnType<SpeckitWorkflowService['parseWorkflowTokenUsage']>): Promise<void> {
    if (tokenUsage.length === 0) return;
    const tokenDirectory = path.join(os.homedir(), '.spadd', '.tokens');
    const tokenPath = path.join(tokenDirectory, `workflow-token-usage-${runId}.json`);
    let existingRecords: typeof tokenUsage = [];
    try {
      const existing = JSON.parse(await readFile(tokenPath, 'utf8')) as { records?: unknown };
      if (Array.isArray(existing.records)) existingRecords = existing.records as typeof tokenUsage;
    } catch {
      // The first occurrence creates the token file.
    }
    const existingKeys = new Set(existingRecords.map((record) => `${record.sessionId}:${record.step}:${record.model}`));
    const newRecords = tokenUsage.filter((record) => !existingKeys.has(`${record.sessionId}:${record.step}:${record.model}`));
    if (newRecords.length === 0) return;
    await mkdir(tokenDirectory, { recursive: true });
    await writeFile(tokenPath, JSON.stringify({ version: 1, records: [...existingRecords, ...newRecords] }, null, 2), 'utf8');
  }

  private async appendWorkflowProcessOutput(runId: string, stdout: string, stderr: string, exitCode: number | null): Promise<void> {
    const runDirectory = path.join(this.clonedRepoPath, '.specify', 'workflows', 'runs', runId);
    const inputsPath = path.join(runDirectory, 'inputs.json');
    const statePath = path.join(runDirectory, 'state.json');
    let spec = '';
    let workflowId = 'bug';
    try {
      const inputs = JSON.parse(await readFile(inputsPath, 'utf8')) as { spec?: unknown; inputs?: { spec?: unknown } };
      spec = String(inputs.inputs?.spec ?? inputs.spec ?? '');
    } catch {
      return;
    }

    try {
      const state = JSON.parse(await readFile(statePath, 'utf8')) as { workflow_id?: unknown };
      workflowId = String(state.workflow_id ?? '').trim() || workflowId;
    } catch {
      // Older runs may not have a readable state file; retain the bug path for compatibility.
    }

    const slug = spec.match(/(?:^|\|\s*)slug=([^|]+)/i)?.[1]?.trim();
    if (!slug) return;
    await this.writeWorkflowProcessOutput(workflowId, slug, runId, stdout, stderr, exitCode, null);
  }

  private parseWorkflowTokenUsage(log: string, runId: string, workflowId = 'workflow', activityOverride?: string, stepOverride?: string): WorkflowTokenUsageRecord[] {
    const normalizedLog = log
      .replace(/\u001b\[[0-?]*[ -/]*[@-~]/g, '')
      .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '');
    const tokenMatches = [...normalizedLog.matchAll(/Tokens\s+↑\s+([\d.]+)([kKmM]?)\s+\(([\d.]+)([kKmM]?)\s+cached,\s*([\d.]+)([kKmM]?)\s+written\)\s+•\s+↓\s+([\d.]+)([kKmM]?)\s+\(([\d.]+)([kKmM]?)\s+reasoning\)/g)];
    if (tokenMatches.length === 0) return [];

    const toTokens = (value: string, suffix: string): number => {
      const multiplier = suffix.toLowerCase() === 'm' ? 1_000_000 : suffix.toLowerCase() === 'k' ? 1_000 : 1;
      return Math.round(Number(value) * multiplier);
    };
    const sessionIds = [...normalizedLog.matchAll(/Resume\s+copilot\s+--resume=([A-Za-z0-9-]+)/g)].map((match) => match[1]);
    const skillSteps = [...normalizedLog.matchAll(/●\s+skill\(([^)]+)\)/g)]
      .map((match) => match[1].trim())
      .filter(Boolean);
    const credits = [...normalizedLog.matchAll(/AI Credits\s+([\d.]+)/gi)].map((match) => Number(match[1]));

    return tokenMatches.map((match, index) => ({
      model: 'copilot',
      inputTokens: toTokens(match[1], match[2]),
      outputTokens: toTokens(match[7], match[8]),
      reasoningTokens: toTokens(match[9], match[10]),
      cacheReadTokens: toTokens(match[3], match[4]),
      cacheWriteTokens: toTokens(match[5], match[6]),
      totalNanoAiu: Math.round((credits[index] || 0) * 1_000_000_000),
      timestamp: new Date().toISOString(),
      sessionId: sessionIds[index] || runId,
      module: `${workflowId}-workflow`,
      activity: activityOverride || skillSteps[index] || 'workflowExecution',
      step: stepOverride || runId
    }));
  }

  private async isHumanLoopEnabled(): Promise<boolean> {
    try {
      const configPath = path.join(os.homedir(), '.spadd', '.configs', 'agent-config.json');
      const config = JSON.parse(await readFile(configPath, 'utf8')) as { processSetup?: { humanLoopEnabled?: unknown } };
      return config.processSetup?.humanLoopEnabled !== false;
    } catch {
      return true;
    }
  }

  private async getConfiguredTechnologyPlatform(): Promise<string> {
    try {
      const configPath = path.join(os.homedir(), '.spadd', '.configs', 'onboarding-config.json');
      const config = JSON.parse(await readFile(configPath, 'utf8')) as { ctrmPlatform?: unknown };
      return String(config.ctrmPlatform ?? '').trim();
    } catch {
      return '';
    }
  }

  private buildWorkflowRunCommand(workflowId: string, workItemNumber: string, prompt: string, slug: string, humanLoopEnabled: boolean, technologyPlatform: string): string[] {
    const branchKeyword = workflowId === 'quick-feature'
      ? 'userstory'
      : workflowId === 'feature' ? 'feature' : workflowId === 'bug' ? 'bug' : '';
    const promptLabel = workflowId === 'quick-feature'
      ? 'User story'
      : workflowId === 'feature' ? 'Feature request' : 'Bug report';
    const platformSkillInstruction = [
      'Workflow instruction (not part of the user request or requirements):',
      'Before repository-specific research, design, implementation, or verification, inspect the cloned repository .github/skills directory.',
      `The technology platform saved during onboarding Step 4 (Setup Technology Platform) is "${technologyPlatform || 'not configured'}".`,
      `Identify and explicitly use skills for "${technologyPlatform || 'not configured'}" installed during onboarding.`,
      'Invoke each applicable skill by name when supported; otherwise read its full SKILL.md and follow its referenced guidance.'
    ].join(' ');
    const spec = [
      platformSkillInstruction,
      ...(branchKeyword ? [`Branch keyword: ${branchKeyword}. Start the generated branch short name with this exact keyword.`] : []),
      `slug=${slug}`,
      `Work item: ${workItemNumber || 'not provided'}`,
      `${promptLabel}: ${prompt || 'not provided'}`
    ].join(' | ');
    const args = ['workflow', 'run', workflowId, '--json', '-i', `spec=${spec}`];
    if (['feature', 'quick-feature'].includes(workflowId)) args.push('-i', `workItemNumber=${workItemNumber || 'not provided'}`);
    if (!humanLoopEnabled) args.push('-i', 'verdict=approve');
    return args;
  }

  private normalizeBugSlug(workItemNumber: string, prompt: string): string {
    const normalized = [workItemNumber, prompt].join('-')
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 80);
    return normalized || `bug-${Date.now()}`;
  }

  private parseWorkflowResult(raw: string): WorkflowResult {
    const text = String(raw || '').trim();
    const startIndex = text.indexOf('{');
    const endIndex = text.lastIndexOf('}');
    if (startIndex < 0 || endIndex <= startIndex) {
      throw new Error('Workflow command did not return a JSON result.');
    }

    const parsed = JSON.parse(text.slice(startIndex, endIndex + 1)) as {
      run_id?: unknown;
      workflow_id?: unknown;
      status?: unknown;
      current_step_id?: unknown;
      current_step_index?: unknown;
      error?: unknown;
    };
    const status = String(parsed.status ?? '').trim();
    if (!status) {
      throw new Error('Workflow command returned an invalid status.');
    }
    if (status === 'failed' || status === 'aborted') {
      throw new Error(String(parsed.error || `Workflow ${status}.`));
    }

    return {
      runId: String(parsed.run_id ?? '').trim() || undefined,
      workflowId: String(parsed.workflow_id ?? '').trim() || undefined,
      status,
      currentStepId: String(parsed.current_step_id ?? '').trim() || undefined,
      currentStepIndex: typeof parsed.current_step_index === 'number' ? parsed.current_step_index : undefined
    };
  }

  private parseWorkflowStatus(raw: string, workflowId: string, excludedRunIds: Set<string> = new Set()): WorkflowResult | null {
    const parsed = JSON.parse(String(raw || '{}')) as {
      runs?: Array<{
        run_id?: unknown;
        workflow_id?: unknown;
        status?: unknown;
        updated_at?: unknown;
      }>;
    };
    const matchingRun = (parsed.runs || [])
      .filter((run) => String(run.workflow_id ?? '').trim() === workflowId && !excludedRunIds.has(String(run.run_id ?? '').trim()))
      .sort((left, right) => String(right.updated_at ?? '').localeCompare(String(left.updated_at ?? '')))[0];

    if (!matchingRun?.run_id) {
      return null;
    }

    return {
      runId: String(matchingRun.run_id),
      workflowId: String(matchingRun.workflow_id ?? workflowId),
      status: String(matchingRun.status ?? 'created'),
      currentStepId: undefined,
      currentStepIndex: undefined
    };
  }
}
