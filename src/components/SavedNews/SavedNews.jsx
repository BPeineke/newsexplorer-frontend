import { Link } from 'react-router'
import Header from '../Header/Header.jsx'

export default function SavedNews({ onSignIn }) {
  return (
    <>
      <Header onSignIn={onSignIn} />
      <main className="page-width saved-news">
        <h1>Saved articles</h1>
        <p>You have no saved articles yet.</p>
        <Link to="/">Explore the news</Link>
      </main>
    </>
  )
}
