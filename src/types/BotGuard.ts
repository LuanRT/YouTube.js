import type { AttIdsRaw } from '../parser/classes/commands/RunAttestationCommand.js';
import type { IBotguardChallenge, IGetChallengeResponse } from '../parser/index.js';
import type { EngagementType } from './Misc.js';

export interface BotGuardSolverChallenge extends IBotguardChallenge {
  ytcfg?: Record<string, unknown>;
}

export interface BotGuardChallengeInfo extends Pick<Required<IGetChallengeResponse>, 'bg_challenge' | 'challenge'> {
  bg_challenge: BotGuardSolverChallenge;
}

export interface BotGuardLogBinding extends AttIdsRaw {
  c: string;
  e: EngagementType;
}

export type WebPoSignalOutputFunction = (buffer: Uint8Array) => Promise<(contentBinding: Uint8Array) => Promise<Uint8Array | undefined>>;
export type WebPoSignalOutput = (WebPoSignalOutputFunction | undefined)[];

export interface BotGuardWebPoBinding {
  contentBinding: BotGuardIntegrityBinding;
  webPoSignalOutput: WebPoSignalOutput;
}

export type BotGuardIntegrityBinding = {
  e: Extract<EngagementType, 'ENGAGEMENT_TYPE_INTEGRITY_GENERATION'>;
  c: string;
};

export interface BotGuardSessionTokenBinding {
  atr_challenge: string;
}

export interface BotGuardSolver<T> {
  solve: (botguard_challenge: BotGuardSolverChallenge, binding: T) => Promise<string>;
}
