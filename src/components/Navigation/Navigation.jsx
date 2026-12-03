import { NavLink } from 'react-router'

export default function Navigation({ onSignIn, signedIn }) {
  return (
    <nav className="nav" aria-label="Main navigation">
      <NavLink to="/" end>Home</NavLink>
      <NavLink to="/saved-news">Saved news</NavLink>
      <button className="nav__sign-in" type="button" onClick={onSignIn}>{signedIn ? 'Sign out' : 'Sign in'}</button>
    </nav>
  )
}
