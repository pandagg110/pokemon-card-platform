import type { ApiResponse } from '../types/index.ts'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

export function createResponse<T>(data: ApiResponse<T>, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  })
}

export function createErrorResponse(error: string, status = 400): Response {
  return createResponse({ success: false, error }, status)
}

export function createSuccessResponse<T>(data: T, message?: string): Response {
  return createResponse({ success: true, data, message })
}