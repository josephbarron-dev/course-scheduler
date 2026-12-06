// Small helpers for the login token we keep in localStorage.
const TOKEN_KEY = 'accessToken'

// A JWT is header.payload.signature. The payload is base64url text, so we can read it
// without a library. (We only read it to show the name and check the expiry. The
// server is the one that really checks the token.)
function decode(token) {
  try {
    const base64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')
    return JSON.parse(atob(base64))
  } catch {
    return null
  }
}

export function saveToken(token) {
  localStorage.setItem(TOKEN_KEY, token)
}

export function clearToken() {
  localStorage.removeItem(TOKEN_KEY)
}

// Returns the token, or null if there is none or it has run out.
export function getToken() {
  const token = localStorage.getItem(TOKEN_KEY)
  if (!token) return null
  const payload = decode(token)
  if (!payload || (payload.exp && payload.exp * 1000 < Date.now())) {
    clearToken()
    return null
  }
  return token
}

// { id, name } of whoever is logged in, or null
export function getUser() {
  const token = getToken()
  return token ? decode(token) : null
}
