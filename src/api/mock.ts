type JsonValue = any

function delay<T>(value: T, ms = 300): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms))
}

export async function apiFetch(url: string): Promise<Response> {
  const data = resolveMock(url)
  const body = await delay(JSON.stringify(data), 200)
  return new Response(body, { status: 200, headers: { 'Content-Type': 'application/json' } })
}

function resolveMock(url: string): JsonValue {
  const u = new URL(url, 'http://localhost')
  const path = u.pathname + (u.search ? u.search : '')

  if (path === '/api/users/123') {
    return { id: 123, name: 'John Doe', city: 'London' }
  }

  if (u.pathname === '/api/weather') {
    const city = u.searchParams.get('city') || 'Moscow'
    if (city === 'Moscow') return { city: 'Moscow', temperature: 15, description: 'Cloudy' }
    if (city === 'London') return { city: 'London', temperature: 18, description: 'Sunny' }
    return { city, temperature: 0, description: 'N/A' }
  }

  if (u.pathname === '/api/stocks') {
    const symbols = (u.searchParams.get('symbols') || '').split(',').filter(Boolean)
    const map: Record<string, { price: number; change: number }> = {
      AAPL: { price: 150.25, change: 1.5 },
      GOOG: { price: 2750.75, change: -10.2 },
    }
    return symbols.map((s) => ({ symbol: s, ...(map[s] || { price: 0, change: 0 }) }))
  }

  if (u.pathname === '/api/dashboard') {
    return [
      { id: 1, component: 'UserProfile', settings: { userId: 123 } },
      { id: 2, component: 'Weather', settings: { defaultCity: 'Moscow' } },
      { id: 3, component: 'StockTicker', settings: { symbols: ['AAPL', 'GOOG'] } },
    ]
  }

  return { message: 'Not Found', path }
}

