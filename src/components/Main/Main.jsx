import About from '../About/About.jsx'
import NewsCard from '../NewsCard/NewsCard.jsx'
import { articles } from '../../utils/articles.js'

export default function Main({ query }) {
  const term = query.toLowerCase()
  const results = articles.filter(({ title, description, tags }) =>
    [title, description, ...tags].some((text) => text.toLowerCase().includes(term)),
  )

  return (
    <main>
      {query && (
        <section className="results" aria-labelledby="results-title">
          <div className="page-width">
            <h2 id="results-title">Search results</h2>
            <p role="status" className="results__status">
              {results.length ? 'Showing sample articles.' : 'No sample articles found.'}
            </p>
            {results.length > 0 && (
              <ul className="news-grid">
                {results.map((article) => <li key={article.id}><NewsCard article={article} /></li>)}
              </ul>
            )}
          </div>
        </section>
      )}
      <About />
    </main>
  )
}
