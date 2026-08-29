import { Request, Response } from 'express';
import os from 'os';
import path from 'path';
import { promises as fsPromises } from 'fs';
import { AgentHarnessWrapper } from '../sdkClients/agentHarnessWrapper';
import { BrownfieldStepResponse } from '../sdkClients/IAgentHarnessService';
import { isTokenLimitExceededError } from '../utils/agent-error.util';

type OnboardingConfig = {
  codingAgent?: string;
  agenticFrameworkPat?: string;
  clonePath?: string;
  clonedRepoPath?: string;
};

type AdaptStepKey = 'scan' | 'bootstrap' | 'validate' | 'migrate';

type AdaptState = {
  activeStepKey: AdaptStepKey;
  runningStepKey: AdaptStepKey | null;
  completedStepKeys: AdaptStepKey[];
  lastTriggered: string;
  lastUpdated: string;
  pendingInteraction?: {
    step: AdaptStepKey;
    sessionId: string;
    promptQuestion?: string;
    options?: string[];
    message: string;
  };
};

const ADAPT_STEPS: AdaptStepKey[] = ['scan', 'bootstrap', 'validate', 'migrate'];

export class AdaptController {
  private static getConfigPath(): string {
    return path.join(os.homedir(), '.spadd', '.configs', 'adapt-config.json');
  }

  private static getOnboardingConfigPath(): string {
    return path.join(os.homedir(), '.spadd', '.configs', 'onboarding-config.json');
  }

  private static createDefaultState(): AdaptState {
    return {
      activeStepKey: 'scan',
      runningStepKey: null,
      completedStepKeys: [],
      lastTriggered: 'No step triggered yet.',
      lastUpdated: new Date().toISOString(),
      pendingInteraction: undefined
    };
  }

  private static isStepKey(value: unknown): value is AdaptStepKey {
    return typeof value === 'string' && ADAPT_STEPS.includes(value as AdaptStepKey);
  }

  private static sanitizeState(raw: unknown): AdaptState {
    const fallback = AdaptController.createDefaultState();

    if (!raw || typeof raw !== 'object') {
      return fallback;
    }

    const candidate = raw as Partial<AdaptState>;

    const completedStepKeys = Array.isArray(candidate.completedStepKeys)
      ? candidate.completedStepKeys.filter((item): item is AdaptStepKey => AdaptController.isStepKey(item))
      : [];

    const firstIncompleteStep = ADAPT_STEPS.find((step) => !completedStepKeys.includes(step));

    const activeStepKey = AdaptController.isStepKey(candidate.activeStepKey)
      ? candidate.activeStepKey
      : firstIncompleteStep || ADAPT_STEPS[ADAPT_STEPS.length - 1];

    const runningStepKey = AdaptController.isStepKey(candidate.runningStepKey)
      ? candidate.runningStepKey
      : null;

    const lastTriggered = typeof candidate.lastTriggered === 'string' && candidate.lastTriggered.trim().length > 0
      ? candidate.lastTriggered
      : fallback.lastTriggered;

    const lastUpdated = typeof candidate.lastUpdated === 'string' && candidate.lastUpdated.trim().length > 0
      ? candidate.lastUpdated
      : fallback.lastUpdated;

    const pendingCandidate = candidate.pendingInteraction;
    const pendingInteraction = pendingCandidate && typeof pendingCandidate === 'object'
      ? {
          step: AdaptController.isStepKey((pendingCandidate as { step?: unknown }).step)
            ? (pendingCandidate as { step: AdaptStepKey }).step
            : activeStepKey,
          sessionId: String((pendingCandidate as { sessionId?: unknown }).sessionId ?? '').trim(),
          promptQuestion: String((pendingCandidate as { promptQuestion?: unknown }).promptQuestion ?? '').trim() || undefined,
          options: Array.isArray((pendingCandidate as { options?: unknown }).options)
            ? ((pendingCandidate as { options: unknown[] }).options.map((item) => String(item ?? '').trim()).filter(Boolean))
            : undefined,
          message: String((pendingCandidate as { message?: unknown }).message ?? '').trim()
        }
      : undefined;

    const normalizedPendingInteraction = pendingInteraction && pendingInteraction.sessionId
      ? pendingInteraction
      : undefined;

    return {
      activeStepKey,
      runningStepKey,
      completedStepKeys,
      lastTriggered,
      lastUpdated,
      pendingInteraction: normalizedPendingInteraction
    };
  }

  private static async readState(): Promise<AdaptState> {
    const filePath = AdaptController.getConfigPath();

    try {
      const raw = await fsPromises.readFile(filePath, 'utf8');
      return AdaptController.sanitizeState(JSON.parse(raw) as unknown);
    } catch (error: any) {
      if (error?.code === 'ENOENT') {
        return AdaptController.createDefaultState();
      }

      throw error;
    }
  }

  private static async readOnboardingConfig(): Promise<OnboardingConfig> {
    const filePath = AdaptController.getOnboardingConfigPath();

    try {
      const raw = await fsPromises.readFile(filePath, 'utf8');
      return (JSON.parse(raw) as OnboardingConfig) || {};
    } catch (error: any) {
      if (error?.code === 'ENOENT') {
        return {};
      }

      throw error;
    }
  }

  private static async runBrownfieldStep(step: AdaptStepKey): Promise<BrownfieldStepResponse> {
    const onboardingConfig = await AdaptController.readOnboardingConfig();
    const codingAgent = String(onboardingConfig.codingAgent ?? '').trim();
    const patToken = String(onboardingConfig.agenticFrameworkPat ?? '').trim();
    const clonedRepoPath = String(onboardingConfig.clonedRepoPath ?? onboardingConfig.clonePath ?? '').trim();

    if (!codingAgent) {
      throw new Error('Onboarding config is missing codingAgent required for brownfield step execution.');
    }

    if (!patToken) {
      throw new Error('Onboarding config is missing agenticFrameworkPat required for brownfield step execution.');
    }

    if (!clonedRepoPath) {
      throw new Error('Onboarding config is missing clonedRepoPath/clonePath required for brownfield step execution.');
    }

    const agentHarnessWrapper = new AgentHarnessWrapper();
    const harnessInitializeOptions = {
      agentFrameworkSdk: codingAgent,
      patToken,
      clonedRepoPath
    };

    await agentHarnessWrapper.initialize(harnessInitializeOptions);
    return agentHarnessWrapper.runbrownfieldStep(step, harnessInitializeOptions);
  }

  private static async continueBrownfieldStep(
    sessionId: string,
    userAnswer: string,
    step: AdaptStepKey
  ): Promise<BrownfieldStepResponse> {
    const onboardingConfig = await AdaptController.readOnboardingConfig();
    const codingAgent = String(onboardingConfig.codingAgent ?? '').trim();
    const patToken = String(onboardingConfig.agenticFrameworkPat ?? '').trim();
    const clonedRepoPath = String(onboardingConfig.clonedRepoPath ?? onboardingConfig.clonePath ?? '').trim();

    if (!codingAgent) {
      throw new Error('Onboarding config is missing codingAgent required for brownfield step execution.');
    }

    if (!patToken) {
      throw new Error('Onboarding config is missing agenticFrameworkPat required for brownfield step execution.');
    }

    if (!clonedRepoPath) {
      throw new Error('Onboarding config is missing clonedRepoPath/clonePath required for brownfield step execution.');
    }

    const agentHarnessWrapper = new AgentHarnessWrapper();
    const harnessInitializeOptions = {
      agentFrameworkSdk: codingAgent,
      patToken,
      clonedRepoPath,
      currentStep: step
    };

    await agentHarnessWrapper.initialize(harnessInitializeOptions);
    return agentHarnessWrapper.continueBrownfieldStep(sessionId, userAnswer, harnessInitializeOptions);
  }

  private static async writeState(nextState: AdaptState): Promise<AdaptState> {
    const filePath = AdaptController.getConfigPath();
    const persistedState: AdaptState = {
      ...nextState,
      lastUpdated: new Date().toISOString()
    };

    await fsPromises.mkdir(path.dirname(filePath), { recursive: true });
    await fsPromises.writeFile(filePath, `${JSON.stringify(persistedState, null, 2)}\n`, 'utf8');

    return persistedState;
  }

  private static jsonError(res: Response, statusCode: number, error: string, details?: string): void {
    res.status(statusCode).json({
      ok: false,
      error,
      ...(details ? { details } : {})
    });
  }

  private static async withState(res: Response, action: (state: AdaptState) => Promise<void>): Promise<void> {
    try {
      const state = await AdaptController.readState();
      await action(state);
    } catch (error: any) {
      if (isTokenLimitExceededError(error)) {
        AdaptController.jsonError(res, 429, error.message);
        return;
      }

      AdaptController.jsonError(
        res,
        500,
        'Failed to process adaptation state.',
        error?.message || String(error)
      );
    }
  }

  private static getNextStep(step: AdaptStepKey): AdaptStepKey | null {
    const currentIndex = ADAPT_STEPS.indexOf(step);
    return ADAPT_STEPS[currentIndex + 1] || null;
  }

  private static extractOptionLabel(optionLine: string): string | null {
    const match = String(optionLine || '').match(/option\s+([a-z])/i);
    return match ? match[1].toUpperCase() : null;
  }

  private static extractOptionAnswer(optionLine: string): string {
    const raw = String(optionLine || '').trim();
    const colonIndex = raw.indexOf(':');
    const value = colonIndex > -1 ? raw.slice(colonIndex + 1) : raw;
    return value.replace(/\*\*/g, '').trim();
  }

  private static normalizePromptAnswer(answer: string, options?: string[]): string {
    const normalizedAnswer = String(answer || '').trim();
    if (!normalizedAnswer || !Array.isArray(options) || options.length === 0) {
      return normalizedAnswer;
    }

    const labelMatch = normalizedAnswer.match(/^(?:option\s+)?([a-z])$/i);
    if (labelMatch) {
      const requestedLabel = labelMatch[1].toUpperCase();
      const matchedOption = options.find((option) => AdaptController.extractOptionLabel(option) === requestedLabel);
      if (matchedOption) {
        return AdaptController.extractOptionAnswer(matchedOption);
      }
    }

    const directOption = options.find((option) => option.trim().toLowerCase() === normalizedAnswer.toLowerCase());
    if (directOption) {
      return AdaptController.extractOptionAnswer(directOption);
    }

    return normalizedAnswer;
  }

  public static create() {
    return {
      getAdaptState: async (_req: Request, res: Response): Promise<void> => {
        await AdaptController.withState(res, async (state) => {
          res.status(200).json({
            ok: true,
            adapt: state
          });
        });
      },

      triggerStep: async (req: Request, res: Response): Promise<void> => {
        const step = req.params.step;

        if (!AdaptController.isStepKey(step)) {
          AdaptController.jsonError(res, 400, 'Invalid adapt step. Use scan|bootstrap|validate|migrate.');
          return;
        }

        await AdaptController.withState(res, async (state) => {
          if (state.runningStepKey) {
            AdaptController.jsonError(res, 409, 'Another adapt step is already running.');
            return;
          }

          if (state.pendingInteraction?.sessionId) {
            AdaptController.jsonError(res, 409, 'Answer the current adaptation prompt before triggering another step.');
            return;
          }

          const isCompletedStep = state.completedStepKeys.includes(step);
          const isCurrentStep = state.activeStepKey === step;

          if (!isCurrentStep && !isCompletedStep) {
            AdaptController.jsonError(res, 400, 'Cannot trigger this step yet. Run the current step first, or rerun an already completed step.');
            return;
          }

          const runningState: AdaptState = {
            ...state,
            runningStepKey: step,
            lastTriggered: `Triggered ${step} process.`
          };

          const nextStep = AdaptController.getNextStep(step);
          const brownfieldResult = await AdaptController.runBrownfieldStep(step);

          if (brownfieldResult.status === 'needs_input' && brownfieldResult.sessionId) {
            const savedState = await AdaptController.writeState({
              ...runningState,
              runningStepKey: null,
              activeStepKey: isCompletedStep ? runningState.activeStepKey : step,
              pendingInteraction: {
                step,
                sessionId: brownfieldResult.sessionId,
                promptQuestion: brownfieldResult.promptQuestion,
                options: brownfieldResult.options,
                message: brownfieldResult.message
              },
              lastTriggered: brownfieldResult.message
            });

            res.status(200).json({
              ok: true,
              adapt: savedState
            });
            return;
          }

          const completedStepKeys = runningState.completedStepKeys.includes(step)
            ? runningState.completedStepKeys
            : [...runningState.completedStepKeys, step];

          const savedState = await AdaptController.writeState({
            ...runningState,
            completedStepKeys,
            runningStepKey: null,
            activeStepKey: isCompletedStep ? runningState.activeStepKey : (nextStep || step),
            pendingInteraction: undefined,
            lastTriggered: `${step} completed. Details - ${brownfieldResult.message}`
          });

          res.status(200).json({
            ok: true,
            adapt: savedState
          });
        });
      },

      respondStep: async (req: Request, res: Response): Promise<void> => {
        const payload = req.body as {
          sessionId?: string;
          answer?: string;
        };

        const sessionId = String(payload.sessionId ?? '').trim();
        const answer = String(payload.answer ?? '').trim();

        if (!sessionId) {
          AdaptController.jsonError(res, 400, 'sessionId is required.');
          return;
        }

        if (!answer) {
          AdaptController.jsonError(res, 400, 'answer is required.');
          return;
        }

        await AdaptController.withState(res, async (state) => {
          if (!state.pendingInteraction || state.pendingInteraction.sessionId !== sessionId) {
            AdaptController.jsonError(res, 409, 'No matching pending interaction found for this session.');
            return;
          }

          const pendingStep = state.pendingInteraction.step;
          const isCompletedStep = state.completedStepKeys.includes(pendingStep);
          const normalizedAnswer = AdaptController.normalizePromptAnswer(answer, state.pendingInteraction.options);
          const brownfieldResult = await AdaptController.continueBrownfieldStep(sessionId, normalizedAnswer, pendingStep);

          if (brownfieldResult.status === 'needs_input' && brownfieldResult.sessionId) {
            const savedState = await AdaptController.writeState({
              ...state,
              runningStepKey: null,
              activeStepKey: isCompletedStep ? state.activeStepKey : pendingStep,
              pendingInteraction: {
                step: pendingStep,
                sessionId: brownfieldResult.sessionId,
                promptQuestion: brownfieldResult.promptQuestion,
                options: brownfieldResult.options,
                message: brownfieldResult.message
              },
              lastTriggered: brownfieldResult.message
            });

            res.status(200).json({
              ok: true,
              adapt: savedState
            });
            return;
          }

          const completedStepKeys = state.completedStepKeys.includes(pendingStep)
            ? state.completedStepKeys
            : [...state.completedStepKeys, pendingStep];
          const nextStep = AdaptController.getNextStep(pendingStep);

          const savedState = await AdaptController.writeState({
            ...state,
            completedStepKeys,
            runningStepKey: null,
            activeStepKey: isCompletedStep ? state.activeStepKey : (nextStep || pendingStep),
            pendingInteraction: undefined,
            lastTriggered: `${pendingStep} completed. Details - ${brownfieldResult.message}`
          });

          res.status(200).json({
            ok: true,
            adapt: savedState
          });
        });
      },

      resetAdaptation: async (_req: Request, res: Response): Promise<void> => {
        await AdaptController.withState(res, async () => {
          const savedState = await AdaptController.writeState({
            ...AdaptController.createDefaultState(),
            pendingInteraction: undefined,
            lastTriggered: 'Adaptation reset. Ready to trigger Scan.'
          });

          res.status(200).json({
            ok: true,
            adapt: savedState
          });
        });
      },

      runAllSteps: async (_req: Request, res: Response): Promise<void> => {
        await AdaptController.withState(res, async () => {
          const savedState = await AdaptController.writeState({
            activeStepKey: 'migrate',
            runningStepKey: null,
            completedStepKeys: [...ADAPT_STEPS],
            pendingInteraction: undefined,
            lastTriggered: 'All adaptation steps completed successfully.',
            lastUpdated: new Date().toISOString()
          });

          res.status(200).json({
            ok: true,
            adapt: savedState
          });
        });
      }
    };
  }
}
