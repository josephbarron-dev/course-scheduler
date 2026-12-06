import { Navigate } from 'react-router-dom'
import { getToken } from '../utils/token'

// Wrap a route in this to keep logged out people out.
// "replace" swaps the history entry, so the back button does not bounce them in a loop.
const RequireAuth = ({ children }) => {
  if (!getToken()) return <Navigate to="/login" replace />
  return children
}

export default RequireAuth
