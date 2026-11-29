import { useEffect, useRef, useState } from 'react'
import { Link, Route, Routes } from 'react-router'
import Header from '../Header/Header.jsx'
import Footer from '../Footer/Footer.jsx'
import Main from '../Main/Main.jsx'
import SavedNews from '../SavedNews/SavedNews.jsx'
import ModalWithForm from '../ModalWithForm/ModalWithForm.jsx'
import { searchNews } from '../../utils/newsApi.js'
import './App.css'

function HomePage({ onSignIn, savedArticles, onToggleSaved }) {
  const [search, setSearch] = useState({ status: 'idle' })
  const activeRequest = useRef(null)

  useEffect(() => () => activeRequest.current?.abort(), [])

  async function handleSearch(query) {
    activeRequest.current?.abort()
    const request = new AbortController()
    activeRequest.current = request
    setSearch({ status: 'loading' })

    try {
      const articles = await searchNews(query, request.signal)
      if (!request.signal.aborted) {
        setSearch({ status: 'success', articles, visibleCount: 3 })
      }
    } catch (error) {
      if (!request.signal.aborted) {
        setSearch({ status: 'error', message: error.message })
      }
    }
  }

  function showMore() {
    setSearch((current) => ({ ...current, visibleCount: current.visibleCount + 3 }))
  }

  return (
    <>
      <Header onSignIn={onSignIn} onSearch={handleSearch} />
      <Main search={search} onShowMore={showMore} savedArticles={savedArticles} onToggleSaved={onToggleSaved} />
    </>
  )
}

const savedArticlesKey = 'newsexplorer.savedArticles'

function loadSavedArticles() {
  try {
    const articles = JSON.parse(localStorage.getItem(savedArticlesKey) ?? '[]')
    if (!Array.isArray(articles)) return []
    return articles.filter((article) => typeof article?.title === 'string' && /^https?:\/\//i.test(article.url ?? ''))
  } catch {
    return []
  }
}

export default function App() {
  const [savedArticles, setSavedArticles] = useState(loadSavedArticles)

  useEffect(() => {
    try {
      localStorage.setItem(savedArticlesKey, JSON.stringify(savedArticles))
    } catch {
      // Saved articles remain available for this session if storage is unavailable.
    }
  }, [savedArticles])

  function toggleSaved(article) {
    setSavedArticles((current) => current.some(({ url }) => url === article.url)
      ? current.filter(({ url }) => url !== article.url)
      : [article, ...current])
  }
  const [modal, setModal] = useState(null)
  const openSignIn = () => setModal('login')
  const closeModal = () => setModal(null)

  return (
    <div className="app">
      <Routes>
        <Route path="/" element={<HomePage onSignIn={openSignIn} savedArticles={savedArticles} onToggleSaved={toggleSaved} />} />
        <Route path="/saved-news" element={<SavedNews onSignIn={openSignIn} articles={savedArticles} onToggleSaved={toggleSaved} />} />
        <Route path="*" element={
          <main className="page-width saved-news">
            <h1>Page not found</h1>
            <Link to="/">Back to Home</Link>
          </main>
        } />
      </Routes>
      <Footer />
      {modal === 'login' && <LoginModal onClose={closeModal} onSwitch={() => setModal('register')} />}
      {modal === 'register' && <RegisterModal onClose={closeModal} onSwitch={openSignIn} />}
    </div>
  )
}

function LoginModal(props) {
  return <ModalWithForm key="login" title="Sign in" alternate="Sign up" {...props} />
}

function RegisterModal(props) {
  return <ModalWithForm key="register" title="Sign up" alternate="Sign in" register {...props} />
}
