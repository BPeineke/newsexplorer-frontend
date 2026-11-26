import { useState } from 'react'
import { Link, Route, Routes } from 'react-router'
import Header from '../Header/Header.jsx'
import Footer from '../Footer/Footer.jsx'
import Main from '../Main/Main.jsx'
import SavedNews from '../SavedNews/SavedNews.jsx'
import ModalWithForm from '../ModalWithForm/ModalWithForm.jsx'
import './App.css'

function HomePage({ onSignIn }) {
  const [query, setQuery] = useState('')

  return (
    <>
      <Header onSignIn={onSignIn} onSearch={setQuery} />
      <Main query={query} />
    </>
  )
}

export default function App() {
  const [modal, setModal] = useState(null)
  const openSignIn = () => setModal('login')
  const closeModal = () => setModal(null)

  return (
    <div className="app">
      <Routes>
        <Route path="/" element={<HomePage onSignIn={openSignIn} />} />
        <Route path="/saved-news" element={<SavedNews onSignIn={openSignIn} />} />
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
