import { Link } from 'react-router'
import Navigation from '../Navigation/Navigation.jsx'
import SearchForm from '../SearchForm/SearchForm.jsx'

export default function Header({ onSignIn, signedIn, onSearch }) {
  return (
    <header className={onSearch ? 'header header_hero' : 'header'}>
      <div className="header__bar">
        <div className="page-width header__row">
          <Link className="wordmark" to="/">NewsExplorer</Link>
          <Navigation signedIn={signedIn} onSignIn={onSignIn} />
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
