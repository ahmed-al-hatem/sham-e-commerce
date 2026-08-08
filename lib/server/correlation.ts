import 'server-only'

export function createCorrelationId(): string {
  return `corr_${crypto.randomUUID()}`
}
