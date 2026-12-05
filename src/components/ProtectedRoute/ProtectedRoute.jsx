import { Navigate, useLocation } from 'react-router'

export default function ProtectedRoute({ signedIn, promptSignIn = true, children }) {
  const { pathname } = useLocation()
  return signedIn ? children : <Navigate to="/" replace state={promptSignIn ? { signInFrom: pathname } : undefined} />
}
