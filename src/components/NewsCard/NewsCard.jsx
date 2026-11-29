const dateFormat = new Intl.DateTimeFormat('en-US', {
  month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC',
})

export default function NewsCard({ article, saved, onToggleSaved }) {
  const date = new Date(article.publishedAt)
  const hasDate = article.publishedAt && Number.isFinite(date.getTime())

  return (
    <article className="news-card">
      <button
        className="news-card__save"
        type="button"
        aria-label={'Bookmark ' + article.title}
        title={saved ? 'Remove bookmark' : 'Bookmark article'}
        aria-pressed={saved}
        onClick={() => onToggleSaved(article)}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 4h12v16l-6-4-6 4z" fill={saved ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" />
        </svg>
      </button>
      {article.image && <img className="news-card__image" src={article.image} alt="" loading="lazy" />}
      {hasDate && <time dateTime={date.toISOString()}>{dateFormat.format(date)}</time>}
      <h3><a href={article.url} target="_blank" rel="noopener noreferrer">{article.title}</a></h3>
      {article.description && <p>{article.description}</p>}
      {article.source && <p className="news-card__source">{article.source}</p>}
    </article>
  )
}
