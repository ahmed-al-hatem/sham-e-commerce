import 'server-only'

export interface SafeLogEntry {
  event: string
  operation: string
  status: number
  code?: string
  durationMs: number
  correlationId: string
}

export function logServerEvent(entry: SafeLogEntry): void {
  console.info('server_event', entry)
}
