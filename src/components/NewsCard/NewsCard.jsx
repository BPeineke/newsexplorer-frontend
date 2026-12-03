import { useState } from 'react'
import bookmarkIcon from '../../images/icons/bookmark.svg'
import bookmarkedIcon from '../../images/icons/bookmark-filled.svg'
import trashIcon from '../../images/icons/trash.svg'

const dateFormat = new Intl.DateTimeFormat('en-US', {
  month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC',
})

export default function NewsCard({ article, saved, onToggleSaved, savedPage = false, canSave = true }) {
  const [failedImage, setFailedImage] = useState(null)
  const date = new Date(article.publishedAt)
  const hasDate = article.publishedAt && Number.isFinite(date.getTime())
  const showImage = article.image && failedImage !== article.image
  const actionLabel = savedPage ? 'Remove bookmark' : 'Bookmark'
  const actionIcon = savedPage ? trashIcon : saved && canSave ? bookmarkedIcon : bookmarkIcon

  return (
    <article className="news-card">
      <div className="news-card__media">
        {showImage && (
          <img
            className="news-card__image"
            src={article.image}
            alt=""
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setFailedImage(article.image)}
          />
        )}
        {savedPage && article.keyword && <span className="news-card__keyword">{article.keyword}</span>}
        <button
          className="news-card__save"
          type="button"
          aria-label={actionLabel + ' ' + article.title}
          aria-disabled={!canSave}
          title={!canSave ? 'Sign in to save articles' : saved ? 'Remove bookmark' : 'Bookmark article'}
          aria-pressed={savedPage ? undefined : Boolean(saved && canSave)}
          onClick={() => { if (canSave) onToggleSaved(article) }}
        >
          <span
            className="news-card__icon"
            aria-hidden="true"
            style={{ '--card-icon': `url(${actionIcon})` }}
          />
        </button>
        {!canSave && <span className="news-card__tooltip" aria-hidden="true">Sign in to save articles</span>}
      </div>
      {hasDate && <time dateTime={date.toISOString()}>{dateFormat.format(date)}</time>}
      <h3><a href={article.url} target="_blank" rel="noopener noreferrer">{article.title}</a></h3>
      {article.description && <p>{article.description}</p>}
      {article.source && <p className="news-card__source">{article.source}</p>}
    </article>
  )
}
