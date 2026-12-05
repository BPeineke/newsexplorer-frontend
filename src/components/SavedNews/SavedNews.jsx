import { Link } from 'react-router'
import Header from '../Header/Header.jsx'
import NewsCard from '../NewsCard/NewsCard.jsx'

export default function SavedNews({ onSignIn, articles, onToggleSaved, user }) {
  const keywords = [...new Set(articles.map(({ keyword }) => keyword).filter(Boolean))]

  return (
    <>
      <Header user={user} onSignIn={onSignIn} />
      <main className="saved-news">
        <section className="page-width" aria-labelledby="saved-title">
          <h1 id="saved-title">Saved articles</h1>
          <p>{articles.length === 1 ? '1 saved article' : articles.length + ' saved articles'}</p>
          {keywords.length > 0 && <p>Keywords: <strong>{keywords.join(', ')}</strong></p>}
          {articles.length === 0 && <Link to="/">Find articles to save</Link>}
        </section>
        {articles.length > 0 && (
          <section className="results" aria-label="Your saved articles">
            <ul className="page-width news-grid news-grid_saved">
              {articles.map((article) => (
                <li key={article.url}>
                  <NewsCard article={article} saved savedPage onToggleSaved={onToggleSaved} />
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
    </>
  )
}
