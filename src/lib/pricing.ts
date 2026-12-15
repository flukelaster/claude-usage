/**
 * Claude model pricing — verified from platform.claude.com/docs 2026-04-14
 * All prices in USD per million tokens
 */

export interface ModelPricing {
  input: number
  output: number
  cacheWrite5m: number
  cacheWrite1h: number
  cacheRead: number
}

// Map raw model strings to pricing family
const MODEL_FAMILY: Record<string, string> = {
  'claude-fable-5-1': 'fable-5.1',
  'claude-fable-5-2': 'fable-5.2',
  'claude-fable-5': 'fable-5',
  'claude-haiku-4-5-20251001': 'haiku-4.5',
  'claude-haiku-4-5': 'haiku-4.5',
  'claude-haiku-5-5': 'haiku-5.5',
  'claude-mythos-5-1': 'mythos-5.1',
  'claude-mythos-5-2': 'mythos-5.2',
  'claude-mythos-5': 'mythos-5',
  'claude-opus-4-1-20250805': 'opus-4.1',
  'claude-opus-4-1': 'opus-4.1',
  'claude-opus-4-20250514': 'opus-4',
  'claude-opus-4-5-20251101': 'opus-4.5',
  'claude-opus-4-5': 'opus-4.5',
  'claude-opus-4-6': 'opus-4.6',
  'claude-opus-4-7': 'opus-4.7',
  'claude-opus-4-8': 'opus-4.8',
  'claude-opus-5-5': 'opus-5.5',
  'claude-opus-5': 'opus-5',
  'claude-sonnet-4-20250514': 'sonnet-4',
  'claude-sonnet-4-5-20250929': 'sonnet-4.5',
  'claude-sonnet-4-5': 'sonnet-4.5',
  'claude-sonnet-4-6': 'sonnet-4.6',
  'claude-sonnet-5-5': 'sonnet-5.5',
  'claude-sonnet-5': 'sonnet-5',
}

export const PRICING: Record<string, ModelPricing> = {
  "fable-5": {
    "cacheRead": 1,
    "cacheWrite1h": 20,
    "cacheWrite5m": 12.50,
    "input": 10,
    "output": 50
  },
  "fable-5.1": {
    "cacheRead": 0.25,
    "cacheWrite1h": 20,
    "cacheWrite5m": 12.50,
    "input": 10,
    "output": 50
  },
  "fable-5.2": {
    "cacheRead": 0.20,
    "cacheWrite1h": 16,
    "cacheWrite5m": 10,
    "input": 8,
    "output": 40
  },
  "haiku-4.5": {
    "cacheRead": 0.10,
    "cacheWrite1h": 2,
    "cacheWrite5m": 1.25,
    "input": 1,
    "output": 5
  },
  "haiku-5.5": {
    "cacheRead": 0.01,
    "cacheWrite1h": 0.20,
    "cacheWrite5m": 0.125,
    "input": 0.10,
    "output": 0.50
  },
  "mythos-5": {
    "cacheRead": 1,
    "cacheWrite1h": 20,
    "cacheWrite5m": 12.50,
    "input": 10,
    "output": 50
  },
  "mythos-5.1": {
    "cacheRead": 0.25,
    "cacheWrite1h": 20,
    "cacheWrite5m": 12.50,
    "input": 10,
    "output": 50
  },
  "mythos-5.2": {
    "cacheRead": 0.20,
    "cacheWrite1h": 16,
    "cacheWrite5m": 10,
    "input": 8,
    "output": 40
  },
  "opus-4": {
    "cacheRead": 1.50,
    "cacheWrite1h": 30,
    "cacheWrite5m": 18.75,
    "input": 15,
    "output": 75
  },
  "opus-4.1": {
    "cacheRead": 1.50,
    "cacheWrite1h": 30,
    "cacheWrite5m": 18.75,
    "input": 15,
    "output": 75
  },
  "opus-4.5": {
    "cacheRead": 0.50,
    "cacheWrite1h": 10,
    "cacheWrite5m": 6.25,
    "input": 5,
    "output": 25
  },
  "opus-4.6": {
    "cacheRead": 0.50,
    "cacheWrite1h": 10,
    "cacheWrite5m": 6.25,
    "input": 5,
    "output": 25
  },
  "opus-4.7": {
    "cacheRead": 0.50,
    "cacheWrite1h": 10,
    "cacheWrite5m": 6.25,
    "input": 5,
    "output": 25
  },
  "opus-4.8": {
    "cacheRead": 0.50,
    "cacheWrite1h": 10,
    "cacheWrite5m": 6.25,
    "input": 5,
    "output": 25
  },
  "opus-5": {
    "cacheRead": 0.50,
    "cacheWrite1h": 10,
    "cacheWrite5m": 6.25,
    "input": 5,
    "output": 25
  },
  "opus-5.5": {
    "cacheRead": 0.20,
    "cacheWrite1h": 8,
    "cacheWrite5m": 5,
    "input": 4,
    "output": 20
  },
  "sonnet-4": {
    "cacheRead": 0.30,
    "cacheWrite1h": 6,
    "cacheWrite5m": 3.75,
    "input": 3,
    "output": 15
  },
  "sonnet-4.5": {
    "cacheRead": 0.30,
    "cacheWrite1h": 6,
    "cacheWrite5m": 3.75,
    "input": 3,
    "output": 15
  },
  "sonnet-4.6": {
    "cacheRead": 0.30,
    "cacheWrite1h": 6,
    "cacheWrite5m": 3.75,
    "input": 3,
    "output": 15
  },
  "sonnet-5": {
    "cacheRead": 0.20,
    "cacheWrite1h": 4,
    "cacheWrite5m": 2.50,
    "input": 2,
    "output": 10
  },
  "sonnet-5.5": {
    "cacheRead": 0.10,
    "cacheWrite1h": 4,
    "cacheWrite5m": 2.50,
    "input": 2,
    "output": 10
  },
}

export const PRICING_LAST_VERIFIED = '2026-12-15'

// Default fallback for unknown models
const FALLBACK_FAMILY = 'sonnet-4.6'

export function getModelFamily(model: string): string {
  return MODEL_FAMILY[model] ?? FALLBACK_FAMILY
}

export function getModelPricing(model: string): ModelPricing {
  const family = getModelFamily(model)
  return PRICING[family] ?? PRICING[FALLBACK_FAMILY]
}

export function getModelDisplayName(model: string): string {
  const family = getModelFamily(model)
  const names: Record<string, string> = {
    'fable-5.1': 'Fable 5.1',
    'fable-5.2': 'Fable 5.2',
    'fable-5': 'Fable 5',
    'haiku-4.5': 'Haiku 4.5',
    'haiku-5.5': 'Haiku 5.5',
    'mythos-5.1': 'Mythos 5.1',
    'mythos-5.2': 'Mythos 5.2',
    'mythos-5': 'Mythos 5',
    'opus-4.1': 'Opus 4.1',
    'opus-4.5': 'Opus 4.5',
    'opus-4.6': 'Opus 4.6',
    'opus-4.7': 'Opus 4.7',
    'opus-4.8': 'Opus 4.8',
    'opus-4': 'Opus 4',
    'opus-5.5': 'Opus 5.5',
    'opus-5': 'Opus 5',
    'sonnet-4.5': 'Sonnet 4.5',
    'sonnet-4.6': 'Sonnet 4.6',
    'sonnet-4': 'Sonnet 4',
    'sonnet-5.5': 'Sonnet 5.5',
    'sonnet-5': 'Sonnet 5',
  }
  return names[family] ?? model
}

export interface TokenUsage {
  inputTokens: number
  outputTokens: number
  cacheCreationTokens: number
  cacheReadTokens: number
  cacheEphemeral5mTokens: number
  cacheEphemeral1hTokens: number
}

/**
 * Calculate estimated cost in USD.
 * Cache write cost uses the weighted average of 5m and 1h rates
 * based on the ephemeral breakdown when available.
 */
export function calcCost(model: string, usage: TokenUsage): number {
  const p = getModelPricing(model)

  const totalCacheWrite = usage.cacheCreationTokens
  let cacheWriteCost: number

  if (totalCacheWrite > 0 && (usage.cacheEphemeral5mTokens > 0 || usage.cacheEphemeral1hTokens > 0)) {
    // Use the breakdown for accurate pricing
    cacheWriteCost = (
      usage.cacheEphemeral5mTokens * p.cacheWrite5m +
      usage.cacheEphemeral1hTokens * p.cacheWrite1h
    ) / 1_000_000
  } else {
    // Fallback: assume 1h cache write (conservative estimate)
    cacheWriteCost = totalCacheWrite * p.cacheWrite1h / 1_000_000
  }

  return (
    usage.inputTokens * p.input / 1_000_000 +
    usage.outputTokens * p.output / 1_000_000 +
    cacheWriteCost +
    usage.cacheReadTokens * p.cacheRead / 1_000_000
  )
}
