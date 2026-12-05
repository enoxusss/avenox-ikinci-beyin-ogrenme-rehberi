import type { AgentPlatform, OperatingSystem } from '../types/academy';

export const OPERATING_SYSTEM_LABELS = {
  windows: 'Windows',
  macos: 'macOS',
  linux: 'Linux',
} satisfies Record<OperatingSystem, string>;

export const AGENT_LABELS = {
  codex: 'Codex',
  antigravity: 'Antigravity',
  claude: 'Claude Code',
} satisfies Record<AgentPlatform, string>;

export const OPERATING_SYSTEMS = ['windows', 'macos', 'linux'] as const;
export const AGENT_PLATFORMS = ['codex', 'antigravity', 'claude'] as const;

export const BEYIN_INVOCATIONS = {
  codex: '$beyin',
  antigravity: '/beyin',
  claude: '/beyin',
} satisfies Record<AgentPlatform, string>;
