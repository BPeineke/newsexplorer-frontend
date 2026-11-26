import { Link } from 'react-router'

export default function Footer() {
  return (
    <footer className="page-width footer">
      <p>© {new Date().getFullYear()} NewsExplorer</p>
      <nav aria-label="Footer navigation">
        <Link to="/">Home</Link>
        <a href="https://tripleten.com/">TripleTen</a>
      </nav>
    </footer>
  )
}
