const sessionKey = 'newsexplorer.demoSession'
const profileKey = 'newsexplorer.demoProfile'
const sessionDuration = 24 * 60 * 60 * 1000
const tokenFormat = /^[0-9a-f-]{36}$/i

export function checkDemoSession() {
  try {
    const session = JSON.parse(localStorage.getItem(sessionKey) ?? 'null')
    if (!tokenFormat.test(session?.token ?? '') || !Number.isFinite(session.expiresAt)
      || session.expiresAt <= Date.now()) return null
    return { name: typeof session.name === 'string' && session.name.trim() ? session.name : 'Reader' }
  } catch {
    return null
  }
}

export function createDemoSession({ email, name }) {
  const normalizedEmail = email.trim().toLowerCase()
  const fallbackName = normalizedEmail.split('@')[0].slice(0, 30)
  let displayName = name || fallbackName

  try {
    if (name) {
      localStorage.setItem(profileKey, JSON.stringify({ email: normalizedEmail, name }))
    } else {
      const profile = JSON.parse(localStorage.getItem(profileKey) ?? 'null')
      if (profile?.email === normalizedEmail && typeof profile.name === 'string' && profile.name.trim()) {
        displayName = profile.name
      }
    }
    localStorage.setItem(sessionKey, JSON.stringify({
      token: crypto.randomUUID(),
      expiresAt: Date.now() + sessionDuration,
      name: displayName,
    }))
  } catch {
    // The demo still works in memory when browser storage is unavailable.
  }
  return { name: displayName }
}

export function clearDemoSession() {
  try {
    localStorage.removeItem(sessionKey)
  } catch {
    // React state can still be cleared.
  }
}
