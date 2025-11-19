import { ApiError } from './apiError'

// If no options are provided, call fetch(url)
const callFetch = (url: string, options?: RequestInit) =>
  options ? fetch(url, options) : fetch(url)

// Build a user-friendly message based on context and HTTP/network details
const buildUserMessage = (
  base: string,
  init: { status?: number; statusText?: string; aborted?: boolean; network?: boolean },
): string => {
  if (init.aborted) return `${base}: The request was aborted or timed out. Please try again.`
  if (init.network) return `${base}: Network error. Check your internet connection and try again.`
  const { status, statusText } = init
  if (!status) return base
  if (status === 404) return `${base}: Not found (404).`
  if (status === 429) return `${base}: Too many requests (429). Please wait a bit and try again`
  if (status >= 500) return `${base}: Server error (${status}). Please try again later.`
  return `${base}: Error (${status}${statusText ? ` ${statusText}` : ''}).`
}

// Centralized fetch + robust error handling returning JSON
export const safeFetchJson = async <T = unknown>(
  url: string,
  baseMessage: string,
  options?: RequestInit,
): Promise<T> => {
  try {
    const response = await callFetch(url, options)

    if (!response.ok) {
      let bodyText: string | undefined
      try {
        const ct = response.headers?.get?.('content-type') || ''
        if (ct.includes('application/json')) {
          const parsed = await response.json()
          bodyText = JSON.stringify(parsed)
        } else {
          bodyText = await response.text()
        }
      } catch {
        // ignore parse errors for the error body
      }

      const userMessage = buildUserMessage(baseMessage, {
        status: response.status,
        statusText: response.statusText,
      })
      throw new ApiError(baseMessage, {
        url,
        status: response.status,
        statusText: response.statusText,
        userMessage,
        body: bodyText,
      })
    }

    try {
      return (await response.json()) as T
    } catch (e) {
      const userMessage = `${baseMessage}: Received invalid JSON from the server.`
      throw new ApiError(baseMessage, { url, userMessage }, { cause: e })
    }
  } catch (e: unknown) {
    if (e instanceof ApiError) throw e
    const aborted =
      typeof e === 'object' && e !== null && 'name' in e && (e as Error).name === 'AbortError'
    const isNetwork =
      e instanceof TypeError ||
      (!aborted && !(typeof e === 'object' && e !== null && 'status' in e))
    const userMessage = buildUserMessage(baseMessage, { aborted: !!aborted, network: isNetwork })
    throw new ApiError(baseMessage, { url, userMessage }, { cause: e })
  }
}
