const sessionKey = 'newsexplorer.demoSession'
const sessionDuration = 24 * 60 * 60 * 1000
const tokenFormat = /^[0-9a-f-]{36}$/i

export function checkDemoSession() {
  try {
    const session = JSON.parse(localStorage.getItem(sessionKey) ?? 'null')
    return tokenFormat.test(session?.token ?? '') && Number.isFinite(session.expiresAt)
      && session.expiresAt > Date.now()
  } catch {
    return false
  }
}

export function createDemoSession() {
  try {
    localStorage.setItem(sessionKey, JSON.stringify({
      token: crypto.randomUUID(),
      expiresAt: Date.now() + sessionDuration,
    }))
  } catch {
    // Demo sign-in still works in memory when browser storage is unavailable.
  }
}

export function clearDemoSession() {
  try {
    localStorage.removeItem(sessionKey)
  } catch {
    // The React session can still be cleared.
  }
}
