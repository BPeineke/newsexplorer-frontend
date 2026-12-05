import { useEffect, useRef, useState } from 'react'
import { Link, Route, Routes, useLocation, useNavigate } from 'react-router'
import Header from '../Header/Header.jsx'
import Footer from '../Footer/Footer.jsx'
import Main from '../Main/Main.jsx'
import SavedNews from '../SavedNews/SavedNews.jsx'
import ProtectedRoute from '../ProtectedRoute/ProtectedRoute.jsx'
import LoginModal from '../LoginModal/LoginModal.jsx'
import RegisterModal from '../RegisterModal/RegisterModal.jsx'
import { searchNews } from '../../utils/newsApi.js'
import { checkDemoSession, clearDemoSession, createDemoSession } from '../../utils/demoSession.js'
import './App.css'

function HomePage({ onSignIn, user, savedArticles, onToggleSaved }) {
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
        setSearch({ status: 'success', articles, visibleCount: 3, keyword: query })
      }
    } catch {
      if (!request.signal.aborted) {
        setSearch({ status: 'error' })
      }
    }
  }

  function showMore() {
    setSearch((current) => ({ ...current, visibleCount: current.visibleCount + 3 }))
  }

  return (
    <>
      <Header onSignIn={onSignIn} user={user} onSearch={handleSearch} />
      <Main signedIn={Boolean(user)} search={search} onShowMore={showMore} savedArticles={savedArticles} onToggleSaved={onToggleSaved} />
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
  const [user, setUser] = useState(checkDemoSession)
  const [signOutLocation, setSignOutLocation] = useState(null)
  const signedIn = Boolean(user)
  const location = useLocation()
  const navigate = useNavigate()
  const signInFrom = location.state?.signInFrom === '/saved-news' ? '/saved-news' : null
  const [savedArticles, setSavedArticles] = useState(loadSavedArticles)

  useEffect(() => {
    try {
      localStorage.setItem(savedArticlesKey, JSON.stringify(savedArticles))
    } catch {
      // Saved articles remain available for this session if storage is unavailable.
    }
  }, [savedArticles])

  function toggleSaved(article) {
    if (!signedIn) return
    setSavedArticles((current) => current.some(({ url }) => url === article.url)
      ? current.filter(({ url }) => url !== article.url)
      : [article, ...current])
  }
  const [modal, setModal] = useState(null)
  const openSignIn = () => setModal('login')
  const activeModal = modal ?? (!signedIn && signInFrom ? 'login' : null)

  function closeModal() {
    setModal(null)
    if (signInFrom) navigate('/', { replace: true })
  }

  function handleSignIn(details) {
    setUser(createDemoSession(details))
    setModal(null)
    if (signInFrom) navigate(signInFrom, { replace: true })
  }

  function handleAccountAction() {
    if (!signedIn) {
      openSignIn()
      return
    }
    clearDemoSession()
    setSignOutLocation(location.key)
    setUser(null)
  }

  return (
    <div className="app">
      <Routes>
        <Route path="/" element={<HomePage user={user} onSignIn={handleAccountAction} savedArticles={savedArticles} onToggleSaved={toggleSaved} />} />
        <Route path="/saved-news" element={<ProtectedRoute signedIn={signedIn} promptSignIn={signOutLocation !== location.key}><SavedNews user={user} onSignIn={handleAccountAction} articles={savedArticles} onToggleSaved={toggleSaved} /></ProtectedRoute>} />
        <Route path="*" element={
          <main className="page-width saved-news">
            <h1>Page not found</h1>
            <Link to="/">Back to Home</Link>
          </main>
        } />
      </Routes>
      <Footer />
      {activeModal === 'login' && <LoginModal onSubmit={handleSignIn} onClose={closeModal} onSwitch={() => setModal('register')} />}
      {activeModal === 'register' && <RegisterModal onSubmit={handleSignIn} onClose={closeModal} onSwitch={openSignIn} />}
    </div>
  )
}
