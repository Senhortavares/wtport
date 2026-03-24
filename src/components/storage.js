export function saveVisitorName(name) {
  localStorage.setItem('visitor_first_name', name)
}

export function getVisitorName() {
  return localStorage.getItem('visitor_first_name') || ''
}

export function clearVisitorName() {
  localStorage.removeItem('visitor_first_name')
}

export function saveLastRoute(route) {
  localStorage.setItem('portfolio_last_route', route)
}

export function getLastRoute() {
  return localStorage.getItem('portfolio_last_route') || '/'
}

export function saveVisitHistory(route) {
  const current = JSON.parse(localStorage.getItem('portfolio_history') || '[]')

  const next = [
    ...current,
    {
      route,
      visitedAt: new Date().toISOString(),
    },
  ].slice(-30)

  localStorage.setItem('portfolio_history', JSON.stringify(next))
}

export function enablePortfolioSound() {
  localStorage.setItem('portfolio_sound_enabled', 'true')
}

export function isPortfolioSoundEnabled() {
  return localStorage.getItem('portfolio_sound_enabled') === 'true'
}