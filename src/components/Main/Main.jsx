import About from '../About/About.jsx'
import NewsCard from '../NewsCard/NewsCard.jsx'
import Preloader from '../Preloader/Preloader.jsx'

export default function Main({ search, onShowMore, savedArticles, onToggleSaved, signedIn }) {
  const { status, articles, visibleCount, keyword } = search

  return (
    <main>
      {status !== 'idle' && (
        <section className="results" aria-labelledby="results-title">
          <div className="page-width">
            <h2 id="results-title">Search results</h2>
            {status === 'loading' && <Preloader />}
            {status === 'error' && <p role="alert">Sorry, something went wrong during the request. Please try again later.</p>}
            {status === 'success' && articles.length === 0 && (
              <p role="status">Nothing Found</p>
            )}
            {status === 'success' && articles.length > 0 && (
              <>
                <ul className="news-grid">
                  {articles.slice(0, visibleCount).map((article) => (
                    <li key={article.url}>
                      <NewsCard
                        article={article}
                        canSave={signedIn}
                        saved={savedArticles.some(({ url }) => url === article.url)}
                        onToggleSaved={(item) => onToggleSaved({ ...item, keyword })}
                      />
                    </li>
                  ))}
                </ul>
                {visibleCount < articles.length && (
                  <button className="results__more" type="button" onClick={onShowMore}>Show more</button>
                )}
              </>
            )}
          </div>
        </section>
      )}
      <About />
    </main>
  )
}
