import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import HomePage    from './pages/HomePage'
import ServicePage from './pages/ServicePage'
import AboutPage   from './pages/AboutPage'
import ProcessPage from './pages/ProcessPage'
import ContactPage from './pages/ContactPage'
import CareersPage from './pages/CareersPage'
import Cursor from './components/Cursor'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <Cursor />
      <ScrollToTop />
      <Routes>
        <Route path="/"               element={<HomePage />} />
        <Route path="/services/:slug" element={<ServicePage />} />
        <Route path="/about"          element={<AboutPage />} />
        <Route path="/process"        element={<ProcessPage />} />
        <Route path="/contact"        element={<ContactPage />} />
        <Route path="/careers"        element={<CareersPage />} />
      </Routes>
    </>
  )
}
