import { Request, Response } from 'express';
import { exec, ExecException } from 'child_process';
import os from 'os';
import path from 'path';
import fs from 'fs';
import { promises as fsPromises } from 'fs';

export class SpaddService {
  private static getEngineRootDirectory(): string {
    if (path.dirname(process.execPath) === process.cwd()) {
      return process.cwd();
    }

    const normalizedDir = path.normalize(__dirname).toLowerCase();
    const distServicesSuffix = path.normalize(path.join('dist', 'services')).toLowerCase();

    if (normalizedDir.endsWith(distServicesSuffix)) {
      return path.resolve(__dirname, '..', '..');
    }

    return path.resolve(__dirname, '..');
  }

  private static getAgentConfigPath(): string {
    return path.join(os.homedir(), '.spadd', '.configs', 'agent-config.json');
  }

  private static getOnboardingConfigPath(): string {
    return path.join(os.homedir(), '.spadd', '.configs', 'onboarding-config.json');
  }

  private static getSpecsDirectory(): string {
    return path.resolve(os.homedir(), '.spadd', 'specs');
  }

  private static getAzureDevOpsConfigPath(): string {
    return path.join(os.homedir(), '.spadd', 'ado-config.json');
  }

  private static async getConstitutionPath(): Promise<string> {
    const onboardingConfigPath = SpaddService.getOnboardingConfigPath();
    const rawConfig = await fsPromises.readFile(onboardingConfigPath, 'utf8');
    const config = JSON.parse(rawConfig) as {
      clonedRepoPath?: unknown;
      clonePath?: unknown;
    };

    const clonedRepoPath = String(config.clonedRepoPath ?? config.clonePath ?? '').trim();
    if (!clonedRepoPath) {
      const error = new Error('Onboarding config is missing clonedRepoPath/clonePath.') as Error & { code?: string };
      error.code = 'ENOENT';
      throw error;
    }

    return path.join(clonedRepoPath, '.specify', 'memory', 'constitution.md');
  }

  private static getDefaultConstitutionDirectory(): string {
    return path.join(SpaddService.getEngineRootDirectory(), 'defaults');
  }

  private static toPlatformSlug(platform: string): string {
    return platform
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  private static getDefaultConstitutionPath(platform?: string): string {
    const baseDir = SpaddService.getDefaultConstitutionDirectory();
    const slug = SpaddService.toPlatformSlug(platform || '');

    if (!slug) {
      return path.join(baseDir, 'constitution.md');
    }

    return path.join(baseDir, `constitution.${slug}.md`);
  }

  private static async getConfiguredTechnologyPlatform(): Promise<string> {
    const configPath = SpaddService.getAgentConfigPath();

    try {
      const raw = await fsPromises.readFile(configPath, 'utf8');
      const parsed = JSON.parse(raw) as {
        technologyPlatform?: {
          ctrmPlatform?: unknown;
        };
      };

      const platform = parsed.technologyPlatform?.ctrmPlatform;
      return typeof platform === 'string' ? platform.trim() : '';
    } catch (error: any) {
      if (error?.code === 'ENOENT') {
        return '';
      }

      throw error;
    }
  }

  private static async ensureDefaultConstitution(): Promise<{
    path: string;
    markdown: string;
    platform: string;
    fallbackToGeneric: boolean;
  }> {
    const platform = await SpaddService.getConfiguredTechnologyPlatform();
    const hasPlatform = platform.length > 0;
    const platformPath = SpaddService.getDefaultConstitutionPath(platform);
    const genericPath = SpaddService.getDefaultConstitutionPath();

    // Resolve order: platform-specific -> generic.
    const preferredPaths = hasPlatform ? [platformPath, genericPath] : [genericPath];

    for (const candidatePath of preferredPaths) {
      try {
        const markdown = await fsPromises.readFile(candidatePath, 'utf8');
        return {
          path: candidatePath,
          markdown,
          platform,
          fallbackToGeneric: hasPlatform && candidatePath === genericPath
        };
      } catch (error: any) {
        if (error?.code !== 'ENOENT') {
          throw error;
        }
      }
    }

    const error = new Error(
      `No default constitution found under ${SpaddService.getDefaultConstitutionDirectory()}. ` +
      `Expected one of: ${preferredPaths.join(', ')}`
    ) as Error & { code?: string };
    error.code = 'ENOENT';
    throw error;
  }

  // Common helper to execute shell commands securely
  private static executeCli(cliCommand: string, res: Response): void {
    exec(cliCommand, (error: ExecException | null, stdout: string, stderr: string) => {
      if (error) {
        res.status(500).json({ error: error.message, details: stderr });
        return;
      }
      res.json({ success: true, output: stdout });
    });
  }

  // 1. Controller for /speckit.specify
  public static async specify(req: Request, res: Response): Promise<void> {
    const { feature } = req.body;
    if (!feature) {
      res.status(400).json({ error: 'Feature name required for specifying.' });
      return;
    }
    const cliCommand = `/speckit.specify --feature ${feature}`;
    SpaddService.executeCli(cliCommand, res);
  }

  // 2. Controller for /speckit.plan
  public static async plan(req: Request, res: Response): Promise<void> {
    const { feature } = req.body;
    if (!feature) {
      res.status(400).json({ error: 'Feature name required for planning.' });
      return;
    }
    const cliCommand = `/speckit.plan --feature ${feature}`;
    SpaddService.executeCli(cliCommand, res);
  }

  // 3. Controller for /speckit.tasks
  public static async tasks(req: Request, res: Response): Promise<void> {
    const { feature } = req.body;
    if (!feature) {
      res.status(400).json({ error: 'Feature name required for generating tasks.' });
      return;
    }
    const cliCommand = `/speckit.tasks --feature ${feature}`;
    SpaddService.executeCli(cliCommand, res);
  }

  // 4. Controller for /speckit.implement
  public static async implement(req: Request, res: Response): Promise<void> {
    const { feature } = req.body;
    if (!feature) {
      res.status(400).json({ error: 'Feature name required for implementation.' });
      return;
    }
    const cliCommand = `/speckit.implement --feature ${feature}`;
    SpaddService.executeCli(cliCommand, res);
  }

  // 5. Controller to fetch generated markdown results
  public static async getSpecResult(req: Request, res: Response): Promise<void> {
    const { feature } = req.params;
    const specPath = path.join(SpaddService.getSpecsDirectory(), `${feature}.md`);

    fs.readFile(specPath, 'utf8', (err: NodeJS.ErrnoException | null, data: string) => {
      if (err) {
        res.status(404).json({ error: `Specification document for '${feature}' not found.` });
        return;
      }
      res.json({ feature, markdown: data });
    });
  }

  // 5b. Controller to list Spadd-generated features chronologically.
  public static async listFeatures(_req: Request, res: Response): Promise<void> {
    const specsDirectory = SpaddService.getSpecsDirectory();

    try {
      const entries = await fsPromises.readdir(specsDirectory, { withFileTypes: true });
      const markdownFiles = entries.filter((entry) => entry.isFile() && entry.name.toLowerCase().endsWith('.md'));

      const features = await Promise.all(
        markdownFiles.map(async (entry) => {
          const filePath = path.join(specsDirectory, entry.name);
          const stats = await fsPromises.stat(filePath);
          const createdAt = stats.birthtime instanceof Date && !Number.isNaN(stats.birthtime.getTime())
            ? stats.birthtime.toISOString()
            : stats.mtime.toISOString();

          return {
            feature: entry.name.replace(/\.md$/i, ''),
            fileName: entry.name,
            path: filePath,
            createdAt,
            updatedAt: stats.mtime.toISOString()
          };
        })
      );

      features.sort((left, right) => {
        const createdDiff = new Date(left.createdAt).getTime() - new Date(right.createdAt).getTime();
        if (createdDiff !== 0) {
          return createdDiff;
        }

        return left.feature.localeCompare(right.feature);
      });

      res.status(200).json({
        ok: true,
        count: features.length,
        features
      });
    } catch (error: any) {
      if (error?.code === 'ENOENT') {
        res.status(200).json({
          ok: true,
          count: 0,
          features: []
        });
        return;
      }

      res.status(500).json({
        ok: false,
        error: 'Failed to list Spadd features.',
        details: error?.message || String(error)
      });
    }
  }

  // 6. Create or update Spec Kit constitution markdown.
  public static async upsertConstitution(req: Request, res: Response): Promise<void> {
    const { markdown, principles, title } = req.body as {
      markdown?: string;
      principles?: string[];
      title?: string;
    };

    const hasMarkdown = typeof markdown === 'string' && markdown.trim().length > 0;
    const hasPrinciples = Array.isArray(principles) && principles.length > 0;

    if (!hasMarkdown && !hasPrinciples) {
      res.status(400).json({
        error: 'Provide constitution content via markdown (string) or principles (string array).'
      });
      return;
    }

    let content = '';
    if (hasMarkdown && markdown) {
      content = markdown.trim();
    } else {
      const heading = typeof title === 'string' && title.trim() ? title.trim() : 'Spec Kit Constitution';
      const lines = [
        `# ${heading}`,
        '',
        `Last updated: ${new Date().toISOString()}`,
        '',
        '## Principles',
        ...(principles as string[]).map((p, i) => `${i + 1}. ${String(p).trim()}`)
      ];
      content = lines.join('\n').trim();
    }

    try {
      const constitutionPath = await SpaddService.getConstitutionPath();
      await fsPromises.mkdir(path.dirname(constitutionPath), { recursive: true });
      const fileExisted = fs.existsSync(constitutionPath);
      await fsPromises.writeFile(constitutionPath, `${content}\n`, 'utf8');

      res.status(fileExisted ? 200 : 201).json({
        ok: true,
        action: fileExisted ? 'updated' : 'created',
        path: constitutionPath
      });
    } catch (error: any) {
      res.status(500).json({
        error: 'Failed to create or update constitution.',
        details: error?.message || String(error)
      });
    }
  }

  // 7. Read default constitution markdown from ~/.spadd/defaults.
  public static async getDefaultConstitution(_req: Request, res: Response): Promise<void> {
    try {
      const defaultConstitution = await SpaddService.ensureDefaultConstitution();
      res.status(200).json({
        ok: true,
        path: defaultConstitution.path,
        markdown: defaultConstitution.markdown,
        source: 'default',
        platform: defaultConstitution.platform,
        fallbackToGeneric: defaultConstitution.fallbackToGeneric
      });
    } catch (error: any) {
      if (error?.code === 'ENOENT') {
        res.status(404).json({
          ok: false,
          error: error?.message || 'Default constitution was not found under ~/.spadd/defaults.'
        });
        return;
      }

      res.status(500).json({
        ok: false,
        error: 'Failed to read default constitution.',
        details: error?.message || String(error)
      });
    }
  }

  // 8. Read active constitution markdown with default fallback.
  public static async getConstitution(_req: Request, res: Response): Promise<void> {
    try {
      const constitutionPath = await SpaddService.getConstitutionPath();
      const markdown = await fsPromises.readFile(constitutionPath, 'utf8');
      res.status(200).json({
        ok: true,
        path: constitutionPath,
        markdown,
        source: 'custom'
      });
    } catch (error: any) {
      if (error?.code === 'ENOENT') {
        try {
          const defaultConstitution = await SpaddService.ensureDefaultConstitution();
          res.status(200).json({
            ok: true,
            path: defaultConstitution.path,
            markdown: defaultConstitution.markdown,
            source: 'default',
            platform: defaultConstitution.platform,
            fallbackToGeneric: defaultConstitution.fallbackToGeneric
          });
        } catch (defaultError: any) {
          if (defaultError?.code === 'ENOENT') {
            res.status(404).json({
              ok: false,
              error: defaultError?.message || 'No default constitution found under ~/.spadd/defaults.'
            });
            return;
          }

          res.status(500).json({
            ok: false,
            error: 'Constitution not found and failed to load default constitution.',
            details: defaultError?.message || String(defaultError)
          });
        }
        return;
      }

      res.status(500).json({
        ok: false,
        error: 'Failed to read constitution.',
        details: error?.message || String(error)
      });
    }
  }

  public static async getAzureDevOpsConnection(_req: Request, res: Response): Promise<void> {
    const configPath = SpaddService.getAzureDevOpsConfigPath();

    try {
      const rawConfig = await fsPromises.readFile(configPath, 'utf8');
      const config = JSON.parse(rawConfig) as {
        Organization?: string;
        Project?: string;
        AreaPath?: string;
        LastUpdated?: string;
      };

      res.status(200).json({
        ok: true,
        path: configPath,
        config
      });
    } catch (error: any) {
      if (error?.code === 'ENOENT') {
        res.status(404).json({
          ok: false,
          error: 'Azure DevOps connection is not configured.',
          path: configPath
        });
        return;
      }

      res.status(500).json({
        ok: false,
        error: 'Failed to read Azure DevOps connection config.',
        details: error?.message || String(error)
      });
    }
  }

  public static async upsertAzureDevOpsConnection(req: Request, res: Response): Promise<void> {
    const payload = req.body as {
      organization?: string;
      project?: string;
      areaPath?: string;
      Organization?: string;
      Project?: string;
      AreaPath?: string;
    };

    const organization = String(payload.organization ?? payload.Organization ?? '').trim();
    const project = String(payload.project ?? payload.Project ?? '').trim();
    const areaPath = String(payload.areaPath ?? payload.AreaPath ?? '').trim();

    if (!organization || !project || !areaPath) {
      res.status(400).json({
        ok: false,
        error: 'organization, project, and areaPath are required.'
      });
      return;
    }

    const configPath = SpaddService.getAzureDevOpsConfigPath();
    const config = {
      Organization: organization,
      Project: project,
      AreaPath: areaPath,
      LastUpdated: new Date().toISOString()
    };

    try {
      await fsPromises.mkdir(path.dirname(configPath), { recursive: true });
      const fileExisted = fs.existsSync(configPath);
      await fsPromises.writeFile(configPath, `${JSON.stringify(config, null, 2)}\n`, 'utf8');

      res.status(fileExisted ? 200 : 201).json({
        ok: true,
        action: fileExisted ? 'updated' : 'created',
        path: configPath,
        config
      });
    } catch (error: any) {
      res.status(500).json({
        ok: false,
        error: 'Failed to save Azure DevOps connection config.',
        details: error?.message || String(error)
      });
    }
  }
}
