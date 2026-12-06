// Custom useFetch hook: data, isPending, error, and authFailed (the server said 401 or 403)
import { useState, useEffect } from 'react'
import { getToken } from '../utils/token'

const useFetch = (url) => {
  const [data, setData] = useState(null)
  const [isPending, setIsPending] = useState(true)
  const [error, setError] = useState(null)
  const [authFailed, setAuthFailed] = useState(false)

  useEffect(() => {
    const controller = new AbortController()
    setIsPending(true)
    setError(null)
    setAuthFailed(false)

    // The token goes on every request. Open routes just ignore it.
    const token = getToken()

    fetch(url, {
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    })
      .then((res) => {
        if (res.status === 401 || res.status === 403) setAuthFailed(true)
        if (!res.ok) throw new Error(`Could not fetch data (HTTP ${res.status})`)
        return res.json()
      })
      .then((json) => {
        setData(json)
        setIsPending(false)
      })
      .catch((err) => {
        if (err.name === 'AbortError') return
        setError(err.message || 'Failed to fetch')
        setIsPending(false)
      })

    return () => controller.abort()
  }, [url])

  return { data, isPending, error, authFailed }
}

export default useFetch
