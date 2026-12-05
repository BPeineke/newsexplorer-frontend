import { useEffect, useId, useRef, useState } from 'react'
import { Link } from 'react-router'
import Navigation from '../Navigation/Navigation.jsx'
import SearchForm from '../SearchForm/SearchForm.jsx'

export default function Header({ onSignIn, user, onSearch }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const toggle = useRef(null)
  const navigationId = useId()
  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    if (!menuOpen) return
    const viewport = window.matchMedia('(max-width: 640px)')
    const close = () => setMenuOpen(false)
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        close()
        toggle.current?.focus()
      }
    }
    viewport.addEventListener('change', close)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      viewport.removeEventListener('change', close)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [menuOpen])

  return (
    <header className={['header', onSearch && 'header_hero', menuOpen && 'header_menu-open'].filter(Boolean).join(' ')}>
      {menuOpen && <div className="header__backdrop" aria-hidden="true" onClick={closeMenu} />}
      <div className="header__bar">
        <div className="page-width header__row">
          <Link className="wordmark" to="/" onClick={closeMenu}>NewsExplorer</Link>
          <button ref={toggle} className="header__menu-toggle" type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-controls={navigationId} aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}>
            <span aria-hidden="true" />
          </button>
          <Navigation id={navigationId} user={user} onNavigate={closeMenu} onSignIn={() => {
            if (menuOpen) toggle.current?.focus()
            closeMenu()
            onSignIn()
          }} />
        </div>
      </div>
      {onSearch && (
        <section className="hero" aria-labelledby="hero-title">
          <h1 id="hero-title">What’s going on in the world?</h1>
          <p>Find the latest news on any topic and save them in your personal account.</p>
          <SearchForm onSearch={onSearch} />
        </section>
      )}
    </header>
  )
}
