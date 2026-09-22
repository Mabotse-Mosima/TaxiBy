import { describe, expect, it, vi } from 'vitest'
import { requestHandler } from './server.js'

describe('GET /health', () => {
  it('returns a service health response', () => {
    const response = {
      setHeader: vi.fn(),
      end: vi.fn(),
      statusCode: 0,
    }

    requestHandler(
      { method: 'GET', url: '/health' } as never,
      response as never,
    )

    expect(response.statusCode).toBe(200)
    expect(response.end).toHaveBeenCalledWith(
      JSON.stringify({ status: 'ok', service: 'taxiby-api' }),
    )
  })
})
