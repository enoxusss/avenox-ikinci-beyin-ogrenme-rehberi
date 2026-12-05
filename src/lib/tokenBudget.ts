/**
 * Teaching model of AvenoxBeyin's context budget (values from beyin_v3_preferences.py
 * and the beyin skill, V3.20.0). Character counts are what Beyin limits; the token
 * figure is a rough 4 characters ≈ 1 token estimate, not a measurement.
 */

export type ContextMode = 'turn' | 'session' | 'off';
export type BudgetClient = 'claude' | 'codex' | 'antigravity';

export interface Profile {
  mode: ContextMode;
  contextChars: number;
  intervalMinutes: number;
  autoSync: boolean;
}

export const PROFILES: Record<'normal' | 'economical' | 'manual', Profile> = {
  normal: { mode: 'turn', contextChars: 5000, intervalMinutes: 0, autoSync: true },
  economical: { mode: 'session', contextChars: 2000, intervalMinutes: 15, autoSync: true },
  manual: { mode: 'off', contextChars: 2000, intervalMinutes: 15, autoSync: false },
};

/** Hook context ceilings the beyin skill keeps for each client. */
export const CLIENT_CAPS: Record<BudgetClient, number | null> = {
  claude: 9500,
  codex: 10000,
  antigravity: null,
};

export interface BudgetInput {
  mode: ContextMode;
  contextChars: number;
  companionChars: number;
  turns: number;
  client: BudgetClient;
  rulesChars: number;
  /** false = opening pack repeated every turn (Antigravity before 3.18.0). */
  dedupe: boolean;
}

export interface BudgetResult {
  sessionStartChars: number;
  perTurnChars: number;
  totalChars: number;
  approxTokens: number;
  capped: boolean;
  rulesShownChars: number;
  rulesTrimmedChars: number;
}

const clamp = (value: number, cap: number | null) => (cap === null ? value : Math.min(value, cap));

export function computeBudget(input: BudgetInput): BudgetResult {
  const cap = CLIENT_CAPS[input.client];
  if (input.mode === 'off') {
    return { sessionStartChars: 0, perTurnChars: 0, totalChars: 0, approxTokens: 0, capped: false, rulesShownChars: 0, rulesTrimmedChars: 0 };
  }
  const opening = input.companionChars > 0 ? input.companionChars : input.contextChars;
  const sessionStartChars = clamp(opening, cap);
  const perTurnRaw = input.mode === 'turn' ? input.contextChars : 0;
  const perTurnChars = clamp(perTurnRaw, cap);
  const capped = sessionStartChars < opening || perTurnChars < perTurnRaw;

  const rulesShare = Math.floor(sessionStartChars / 2);
  const rulesShownChars = Math.min(input.rulesChars, rulesShare);
  const rulesTrimmedChars = Math.max(0, input.rulesChars - rulesShownChars);

  const turns = Math.max(1, input.turns);
  const openingTotal = input.dedupe ? sessionStartChars : sessionStartChars * turns;
  const totalChars = openingTotal + perTurnChars * (input.mode === 'turn' ? turns : 0);

  return {
    sessionStartChars,
    perTurnChars,
    totalChars,
    approxTokens: Math.round(totalChars / 4),
    capped,
    rulesShownChars,
    rulesTrimmedChars,
  };
}
