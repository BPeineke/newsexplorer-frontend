import { useState } from 'react'

export default function SearchForm({ onSearch }) {
  const [value, setValue] = useState('')
  const [error, setError] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    const query = value.trim()
    setError(!query)
    if (query) onSearch(query)
  }

  return (
    <form className="search" role="search" noValidate onSubmit={handleSubmit}>
      <div className="search__controls">
        <label className="visually-hidden" htmlFor="news-query">Search for news</label>
        <input
          id="news-query"
          type="search"
          maxLength={500}
          required
          placeholder="Enter topic"
          value={value}
          aria-invalid={error || undefined}
          aria-describedby={error ? 'search-error' : undefined}
          onChange={(event) => {
            setValue(event.target.value)
            setError(false)
          }}
        />
        <button type="submit">Search</button>
      </div>
      {error && <p className="search__error" id="search-error" role="alert">Please enter a keyword.</p>}
    </form>
  )
}
