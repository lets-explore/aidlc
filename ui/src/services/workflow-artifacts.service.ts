export type WorkflowArtifact = { name: string; path: string };
export type WorkflowArtifactGroup = { title: string; artifacts: WorkflowArtifact[] };

const ARTIFACT_GROUP_TITLES = [
  'Business Design',
  'Technical Design',
  'Testing',
  'Implementation'
] as const;

export function groupMarkdownArtifacts(artifacts: readonly WorkflowArtifact[]): WorkflowArtifactGroup[] {
  const groupedArtifacts = new Map<string, WorkflowArtifact[]>(ARTIFACT_GROUP_TITLES.map((title) => [title, []]));

  for (const artifact of artifacts) {
    const artifactPath = artifact.path.replace(/\\/g, '/');
    const fileName = artifactPath.split('/').pop()?.toLowerCase() || artifact.name.toLowerCase();

    const groupTitle = fileName === 'spec.md' || fileName === 'requirements.md'
      ? 'Business Design'
      : ['plan.md', 'research.md', 'data-model.md', 'tasks.md'].includes(fileName)
        ? 'Technical Design'
        : fileName === 'test-plan.md'
          ? 'Testing'
          : 'Implementation';
    groupedArtifacts.get(groupTitle)?.push(artifact);
  }

  return ARTIFACT_GROUP_TITLES.flatMap((title) => {
    const grouped = groupedArtifacts.get(title) ?? [];
    if (grouped.length === 0) return [];
    return [{
      title,
      artifacts: grouped.sort((left, right) => left.path.localeCompare(right.path, undefined, { numeric: true, sensitivity: 'base' }))
    }];
  });
}