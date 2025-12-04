export class ApiError extends Error {
  readonly name = 'ApiError'
  readonly url: string
  readonly status?: number
  readonly statusText?: string
  // A message crafted for end-users (safe to display in UI)
  readonly userMessage: string
  // Raw error body (stringified) if available for debugging
  readonly body?: string

  constructor(
    message: string,
    info: { url: string; status?: number; statusText?: string; userMessage: string; body?: string },
    options?: { cause?: unknown },
  ) {
    super(message)
    if (options?.cause) {
      // Maintain cause if supported by runtime (Node 16+/modern browsers)
      ;(this as unknown as { cause?: unknown }).cause = options.cause
    }
    this.url = info.url
    this.status = info.status
    this.statusText = info.statusText
    this.userMessage = info.userMessage
    this.body = info.body
  }
}
