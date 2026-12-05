import { NavLink } from 'react-router'

export default function Navigation({ id, onNavigate, onSignIn, user }) {
  return (
    <nav id={id} className="nav" aria-label="Main navigation">
      <NavLink to="/" end onClick={onNavigate}>Home</NavLink>
      {user && <NavLink to="/saved-news" onClick={onNavigate}>Saved articles</NavLink>}
      <button className="nav__sign-in" type="button" onClick={onSignIn} aria-label={user ? 'Sign out: ' + user.name : undefined}>
        <span>{user ? user.name : 'Sign in'}</span>
        {user && (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M11 4H5v16h6m-1-8h10m-4-4 4 4-4 4" />
          </svg>
        )}
      </button>
    </nav>
  )
}
