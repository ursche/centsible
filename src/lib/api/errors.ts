import { AxiosError } from 'axios'

interface LaravelErrorBody {
  message?: string
  errors?: Record<string, string[]>
}

export function getErrorMessage(error: unknown): string {
  if (error instanceof AxiosError) {
    const body = error.response?.data as LaravelErrorBody | undefined
    if (body?.message) return body.message
    if (error.message) return error.message
  }
  if (error instanceof Error) return error.message
  return 'Something went wrong. Please try again.'
}

export function getFieldErrors(error: unknown): Record<string, string> | undefined {
  if (error instanceof AxiosError) {
    const body = error.response?.data as LaravelErrorBody | undefined
    if (body?.errors) {
      const flat: Record<string, string> = {}
      for (const [field, messages] of Object.entries(body.errors)) {
        if (messages[0]) flat[field] = messages[0]
      }
      return flat
    }
  }
  return undefined
}
