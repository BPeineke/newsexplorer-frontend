const dateFormat = new Intl.DateTimeFormat('en-US', {
  month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC',
})

export default function NewsCard({ article }) {
  const date = new Date(article.publishedAt)
  const hasDate = article.publishedAt && Number.isFinite(date.getTime())

  return (
    <article className="news-card">
      {article.image && <img className="news-card__image" src={article.image} alt="" loading="lazy" />}
      {hasDate && <time dateTime={date.toISOString()}>{dateFormat.format(date)}</time>}
      <h3><a href={article.url} target="_blank" rel="noopener noreferrer">{article.title}</a></h3>
      {article.description && <p>{article.description}</p>}
      {article.source && <p className="news-card__source">{article.source}</p>}
    </article>
  )
}
